/**
 * Graph Visualization
 * Renders nodes and connections on canvas
 */

const GraphRenderer = {
    // State
    nodes: [],
    connections: [],
    config: {},

    // DOM elements
    container: null,
    nodesLayer: null,
    connectionsLayer: null,

    // View state
    zoom: 1,
    panX: 0,
    panY: 0,

    // Interaction state
    isDragging: false,
    isPanning: false,
    dragNode: null,
    dragOffset: { x: 0, y: 0 },
    dragStartPos: { x: 0, y: 0 },
    hasDragged: false,
    lastMousePos: { x: 0, y: 0 },
    selectedNodeIndex: null,

    /**
     * Initialize the graph renderer
     */
    init() {
        this.container = document.getElementById('graph-container');
        this.nodesLayer = document.getElementById('nodes-layer');
        this.connectionsLayer = document.getElementById('connections-layer');

        this.setupEventListeners();
        this.updateZoomDisplay();
    },

    /**
     * Setup event listeners for pan, zoom, and drag
     */
    setupEventListeners() {
        // Zoom with scroll
        this.container.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            this.setZoom(this.zoom + delta, e.clientX, e.clientY);
        });

        // Pan with mouse drag on background
        this.container.addEventListener('mousedown', (e) => {
            if (e.target === this.container || e.target === this.nodesLayer) {
                this.isPanning = true;
                this.lastMousePos = { x: e.clientX, y: e.clientY };
                this.container.style.cursor = 'grabbing';
            }
        });

        document.addEventListener('mousemove', (e) => {
            if (this.isPanning) {
                const dx = e.clientX - this.lastMousePos.x;
                const dy = e.clientY - this.lastMousePos.y;
                this.panX += dx;
                this.panY += dy;
                this.lastMousePos = { x: e.clientX, y: e.clientY };
                this.updateTransform();
            } else if (this.isDragging && this.dragNode !== null) {
                const nodeIndex = this.dragNode.index;
                const node = this.nodes[nodeIndex];

                // Safety check - make sure node still exists
                if (!node) {
                    console.warn('Node not found during drag:', nodeIndex);
                    this.isDragging = false;
                    this.dragNode = null;
                    return;
                }

                // Check if mouse has moved enough to count as a drag
                if (this.dragStartPos) {
                    const dx = Math.abs(e.clientX - this.dragStartPos.x);
                    const dy = Math.abs(e.clientY - this.dragStartPos.y);
                    if (dx > 5 || dy > 5) {
                        this.hasDragged = true;
                    }
                }

                const rect = this.container.getBoundingClientRect();

                // Calculate new position considering zoom and pan
                const newX = (e.clientX - rect.left - this.panX) / this.zoom - this.dragOffset.x;
                const newY = (e.clientY - rect.top - this.panY) / this.zoom - this.dragOffset.y;

                // Validate coordinates are valid numbers
                if (!isNaN(newX) && !isNaN(newY) && isFinite(newX) && isFinite(newY)) {
                    node.x = newX;
                    node.y = newY;
                    this.updateNodePosition(nodeIndex);
                    this.renderConnections();
                }
            }
        });

        document.addEventListener('mouseup', () => {
            if (this.isPanning) {
                this.isPanning = false;
                this.container.style.cursor = 'grab';
            }
            if (this.isDragging) {
                this.isDragging = false;
                if (this.dragNode !== null) {
                    const el = document.querySelector(`[data-node-index="${this.dragNode.index}"]`);
                    if (el) {
                        el.classList.remove('dragging');
                    }
                }
                this.dragNode = null;
                this.dragStartPos = null;
                // Note: hasDragged is reset in mousedown, not here
            }
        });

        // Zoom buttons
        document.getElementById('zoom-in').addEventListener('click', () => {
            this.setZoom(this.zoom + 0.1);
        });

        document.getElementById('zoom-out').addEventListener('click', () => {
            this.setZoom(this.zoom - 0.1);
        });

        document.getElementById('zoom-fit').addEventListener('click', () => {
            this.fitToView();
        });
    },

    /**
     * Load nodes and connections from parsed data
     */
    load(parsedData) {
        this.nodes = parsedData.script.map((node, index) => ({
            ...node,
            _index: index,
            x: 0,
            y: 0
        }));

        this.config = {
            backgrounds: parsedData.backgrounds,
            music: parsedData.music,
            sfx: parsedData.sfx
        };

        this.connections = ScenarioParser.buildConnections(this.nodes);

        // Auto-layout nodes
        this.autoLayout();

        // Render
        this.render();

        // Update stats
        document.getElementById('node-count').textContent = this.nodes.length;
        document.getElementById('connection-count').textContent = this.connections.length;

        // Hide empty state
        document.getElementById('empty-state').classList.add('hidden');

        // Fit to view
        setTimeout(() => this.fitToView(), 100);
    },

    /**
     * Auto-layout nodes in a tree-like structure
     */
    autoLayout() {
        const nodeWidth = 220;
        const nodeHeight = 120;
        const horizontalGap = 80;
        const verticalGap = 50;

        // Build adjacency map
        const adjacency = {};
        const incoming = {};

        this.nodes.forEach((_, index) => {
            adjacency[index] = [];
            incoming[index] = 0;
        });

        this.connections.forEach(conn => {
            adjacency[conn.from].push(conn.to);
            incoming[conn.to]++;
        });

        // Find root nodes (no incoming)
        const visited = new Set();
        const levels = [];

        // Start with nodes that have no incoming connections
        let currentLevel = [];
        this.nodes.forEach((_, index) => {
            if (incoming[index] === 0) {
                currentLevel.push(index);
            }
        });

        // If no root found, start with index 0
        if (currentLevel.length === 0 && this.nodes.length > 0) {
            currentLevel.push(0);
        }

        // BFS to determine levels
        while (currentLevel.length > 0) {
            const levelNodes = currentLevel.filter(i => !visited.has(i));
            if (levelNodes.length === 0) break;

            levels.push(levelNodes);
            levelNodes.forEach(i => visited.add(i));

            const nextLevel = [];
            levelNodes.forEach(nodeIndex => {
                adjacency[nodeIndex].forEach(target => {
                    if (!visited.has(target)) {
                        nextLevel.push(target);
                    }
                });
            });

            currentLevel = [...new Set(nextLevel)];
        }

        // Add unvisited nodes to their own level
        this.nodes.forEach((_, index) => {
            if (!visited.has(index)) {
                levels.push([index]);
                visited.add(index);
            }
        });

        // Position nodes by level
        levels.forEach((levelNodes, levelIndex) => {
            const levelWidth = levelNodes.length * (nodeWidth + horizontalGap) - horizontalGap;
            const startX = -levelWidth / 2;

            levelNodes.forEach((nodeIndex, posIndex) => {
                this.nodes[nodeIndex].x = startX + posIndex * (nodeWidth + horizontalGap);
                this.nodes[nodeIndex].y = levelIndex * (nodeHeight + verticalGap);
            });
        });

        // Center the graph
        this.panX = this.container.clientWidth / 2;
        this.panY = 100;
    },

    /**
     * Render all nodes
     */
    render() {
        this.nodesLayer.innerHTML = '';

        this.nodes.forEach((node, index) => {
            this.renderNode(node, index);
        });

        this.renderConnections();
        this.updateTransform();
    },

    /**
     * Render a single node
     */
    renderNode(node, index) {
        const type = ScenarioParser.getNodeType(node, index);

        const el = document.createElement('div');
        el.className = `graph-node node-${type}`;
        el.dataset.nodeIndex = index;
        el.style.left = `${node.x}px`;
        el.style.top = `${node.y}px`;

        // Node header
        const header = document.createElement('div');
        header.className = 'node-header';

        const label = document.createElement('span');
        label.className = 'node-label';
        label.textContent = node.label || `#${index}`;
        header.appendChild(label);

        const indexBadge = document.createElement('span');
        indexBadge.className = 'node-index';
        indexBadge.textContent = `[${index}]`;
        header.appendChild(indexBadge);

        el.appendChild(header);

        // Speaker
        if (node.speaker) {
            const speaker = document.createElement('div');
            speaker.className = 'node-speaker';
            speaker.textContent = node.speaker;
            el.appendChild(speaker);
        }

        // Text preview
        if (node.text) {
            const text = document.createElement('div');
            text.className = 'node-text';
            text.textContent = node.text;
            el.appendChild(text);
        }

        // Choices
        if (node.choices && node.choices.length > 0) {
            const choices = document.createElement('div');
            choices.className = 'node-choices';

            node.choices.forEach(choice => {
                const choiceItem = document.createElement('div');
                choiceItem.className = 'node-choice-item';
                choiceItem.textContent = choice.text;
                choices.appendChild(choiceItem);
            });

            el.appendChild(choices);
        }

        // Connection points
        const connIn = document.createElement('div');
        connIn.className = 'node-connection-in';
        el.appendChild(connIn);

        const connOut = document.createElement('div');
        connOut.className = 'node-connection-out';
        el.appendChild(connOut);

        // Event listeners
        el.addEventListener('mousedown', (e) => {
            if (e.target === connIn || e.target === connOut) return;

            e.stopPropagation();
            this.isDragging = true;
            this.dragNode = { element: el, index };
            this.dragStartPos = { x: e.clientX, y: e.clientY };
            this.hasDragged = false;
            el.classList.add('dragging');

            const rect = el.getBoundingClientRect();

            this.dragOffset = {
                x: (e.clientX - rect.left) / this.zoom,
                y: (e.clientY - rect.top) / this.zoom
            };
        });

        el.addEventListener('click', (e) => {
            e.stopPropagation();
            // Only select if we didn't actually drag (mouse didn't move much)
            if (!this.hasDragged) {
                this.selectNode(index);
            }
        });

        this.nodesLayer.appendChild(el);
    },

    /**
     * Update position of a single node
     */
    updateNodePosition(index) {
        const node = this.nodes[index];
        const el = document.querySelector(`[data-node-index="${index}"]`);
        if (el) {
            el.style.left = `${node.x}px`;
            el.style.top = `${node.y}px`;
        }
    },

    /**
     * Render SVG connections
     */
    renderConnections() {
        this.connectionsLayer.innerHTML = '';

        // Add arrow marker definition
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
        marker.id = 'arrowhead';
        marker.setAttribute('markerWidth', '10');
        marker.setAttribute('markerHeight', '7');
        marker.setAttribute('refX', '9');
        marker.setAttribute('refY', '3.5');
        marker.setAttribute('orient', 'auto');

        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        polygon.setAttribute('points', '0 0, 10 3.5, 0 7');
        polygon.setAttribute('fill', '#7c3aed');
        marker.appendChild(polygon);
        defs.appendChild(marker);

        // Choice arrow marker
        const markerChoice = marker.cloneNode(true);
        markerChoice.id = 'arrowhead-choice';
        markerChoice.querySelector('polygon').setAttribute('fill', '#f59e0b');
        defs.appendChild(markerChoice);

        this.connectionsLayer.appendChild(defs);

        const nodeWidth = 220;
        const nodeHeight = 80;

        this.connections.forEach(conn => {
            const fromNode = this.nodes[conn.from];
            const toNode = this.nodes[conn.to];

            if (!fromNode || !toNode) return;

            const fromX = fromNode.x + nodeWidth / 2;
            const fromY = fromNode.y + nodeHeight;
            const toX = toNode.x + nodeWidth / 2;
            const toY = toNode.y;

            // Create curved path
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

            const midY = (fromY + toY) / 2;
            const controlOffset = Math.abs(toY - fromY) / 2;

            const d = `M ${fromX} ${fromY} 
                       C ${fromX} ${fromY + controlOffset}, 
                         ${toX} ${toY - controlOffset}, 
                         ${toX} ${toY}`;

            path.setAttribute('d', d);
            path.classList.add('connection-line');

            if (conn.type === 'choice') {
                path.classList.add('choice-line');
                path.setAttribute('marker-end', 'url(#arrowhead-choice)');
            } else {
                path.setAttribute('marker-end', 'url(#arrowhead)');
            }

            this.connectionsLayer.appendChild(path);
        });
    },

    /**
     * Select a node
     */
    selectNode(index) {
        // Deselect previous
        if (this.selectedNodeIndex !== null) {
            const prevEl = document.querySelector(`[data-node-index="${this.selectedNodeIndex}"]`);
            if (prevEl) prevEl.classList.remove('selected');
        }

        // Select new
        this.selectedNodeIndex = index;
        const el = document.querySelector(`[data-node-index="${index}"]`);
        if (el) el.classList.add('selected');

        // Trigger editor update
        if (window.NodeEditor) {
            NodeEditor.loadNode(index, this.nodes[index]);
        }
    },

    /**
     * Deselect all nodes
     */
    deselectAll() {
        if (this.selectedNodeIndex !== null) {
            const prevEl = document.querySelector(`[data-node-index="${this.selectedNodeIndex}"]`);
            if (prevEl) prevEl.classList.remove('selected');
        }
        this.selectedNodeIndex = null;
    },

    /**
     * Update node data and re-render
     */
    updateNode(index, data) {
        Object.assign(this.nodes[index], data);

        // Re-render the node
        const oldEl = document.querySelector(`[data-node-index="${index}"]`);
        if (oldEl) {
            const x = this.nodes[index].x;
            const y = this.nodes[index].y;
            oldEl.remove();
            this.renderNode(this.nodes[index], index);

            // Re-select
            if (this.selectedNodeIndex === index) {
                const newEl = document.querySelector(`[data-node-index="${index}"]`);
                if (newEl) newEl.classList.add('selected');
            }
        }

        // Re-build connections if goto/choices changed
        this.connections = ScenarioParser.buildConnections(this.nodes);
        this.renderConnections();
        document.getElementById('connection-count').textContent = this.connections.length;
    },

    /**
     * Set zoom level
     */
    setZoom(newZoom, centerX, centerY) {
        const oldZoom = this.zoom;
        this.zoom = Math.max(0.2, Math.min(2, newZoom));

        // Adjust pan to zoom toward mouse position
        if (centerX !== undefined && centerY !== undefined) {
            const rect = this.container.getBoundingClientRect();
            const mouseX = centerX - rect.left;
            const mouseY = centerY - rect.top;

            this.panX = mouseX - (mouseX - this.panX) * (this.zoom / oldZoom);
            this.panY = mouseY - (mouseY - this.panY) * (this.zoom / oldZoom);
        }

        this.updateTransform();
        this.updateZoomDisplay();
    },

    /**
     * Fit all nodes in view
     */
    fitToView() {
        if (this.nodes.length === 0) return;

        // Find bounds
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;

        this.nodes.forEach(node => {
            minX = Math.min(minX, node.x);
            maxX = Math.max(maxX, node.x + 220);
            minY = Math.min(minY, node.y);
            maxY = Math.max(maxY, node.y + 120);
        });

        const graphWidth = maxX - minX;
        const graphHeight = maxY - minY;
        const containerWidth = this.container.clientWidth;
        const containerHeight = this.container.clientHeight;

        // Calculate zoom to fit
        const zoomX = containerWidth / (graphWidth + 100);
        const zoomY = containerHeight / (graphHeight + 100);
        this.zoom = Math.min(zoomX, zoomY, 1);

        // Center
        this.panX = (containerWidth - graphWidth * this.zoom) / 2 - minX * this.zoom;
        this.panY = (containerHeight - graphHeight * this.zoom) / 2 - minY * this.zoom + 50;

        this.updateTransform();
        this.updateZoomDisplay();
    },

    /**
     * Update CSS transform
     */
    updateTransform() {
        this.nodesLayer.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.zoom})`;
        this.nodesLayer.style.transformOrigin = '0 0';

        this.connectionsLayer.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.zoom})`;
        this.connectionsLayer.style.transformOrigin = '0 0';
    },

    /**
     * Update zoom display
     */
    updateZoomDisplay() {
        document.getElementById('zoom-level').textContent = `${Math.round(this.zoom * 100)}%`;
    },

    /**
     * Get all nodes for export
     */
    getNodes() {
        return this.nodes.map(node => {
            const { _index, x, y, ...nodeData } = node;
            return nodeData;
        });
    },

    /**
     * Get config for export
     */
    getConfig() {
        return this.config;
    }
};

// Export
if (typeof window !== 'undefined') {
    window.GraphRenderer = GraphRenderer;
}
