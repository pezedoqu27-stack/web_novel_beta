/**
 * Node Editor
 * Sidebar editor for modifying node properties
 */

const NodeEditor = {
    currentNodeIndex: null,
    currentNode: null,
    sidebarContent: null,
    sidebar: null,

    /**
     * Initialize the editor
     */
    init() {
        this.sidebar = document.getElementById('sidebar');
        this.sidebarContent = document.getElementById('sidebar-content');

        // Close button
        document.getElementById('sidebar-close').addEventListener('click', () => {
            this.close();
        });

        // Click outside to deselect
        document.getElementById('graph-container').addEventListener('click', (e) => {
            if (e.target.id === 'graph-container' || e.target.id === 'nodes-layer') {
                GraphRenderer.deselectAll();
                this.showEmpty();
            }
        });
    },

    /**
     * Load a node into the editor
     */
    loadNode(index, node) {
        this.currentNodeIndex = index;
        this.currentNode = { ...node };
        this.sidebar.classList.remove('collapsed');
        this.render();
    },

    /**
     * Show empty state
     */
    showEmpty() {
        this.currentNodeIndex = null;
        this.currentNode = null;
        this.sidebarContent.innerHTML = `
            <div class="sidebar-empty">
                <p>Выберите узел на графе для редактирования</p>
            </div>
        `;
    },

    /**
     * Close the sidebar
     */
    close() {
        this.sidebar.classList.add('collapsed');
        GraphRenderer.deselectAll();
        this.currentNodeIndex = null;
        this.currentNode = null;
    },

    /**
     * Render the editor form
     */
    render() {
        if (!this.currentNode) {
            this.showEmpty();
            return;
        }

        const node = this.currentNode;
        const type = ScenarioParser.getNodeType(node, this.currentNodeIndex);

        const typeLabels = {
            start: '🟢 Начало',
            end: '🔴 Конец',
            choice: '🟡 Выбор',
            dialogue: '🔵 Диалог',
            transition: '🟣 Переход'
        };

        this.sidebarContent.innerHTML = `
            <div class="editor-form">
                <div class="form-group">
                    <label class="form-label">Тип узла</label>
                    <div class="node-type-badge" style="
                        background: var(--bg-tertiary);
                        padding: 8px 12px;
                        border-radius: 6px;
                        font-size: 0.875rem;
                    ">${typeLabels[type] || type} • [${this.currentNodeIndex}]</div>
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-label">Метка (Label)</label>
                    <input type="text" class="form-input" id="node-label" 
                           value="${node.label || ''}" 
                           placeholder="например: start, branch_1">
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-speaker">Говорящий (Speaker)</label>
                    <input type="text" class="form-input" id="node-speaker" 
                           value="${node.speaker || ''}" 
                           placeholder="Имя персонажа или пусто для нарратора">
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-text">Текст диалога</label>
                    <textarea class="form-textarea" id="node-text" 
                              placeholder="Введите текст диалога...">${node.text || ''}</textarea>
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-background">Фон (Background)</label>
                    <input type="text" class="form-input" id="node-background" 
                           value="${node.background || ''}" 
                           placeholder="class_day, garazh_night, etc.">
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-music">Музыка (Music)</label>
                    <input type="text" class="form-input" id="node-music" 
                           value="${node.music || ''}" 
                           placeholder="main_theme, mysterious_theme, etc.">
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-transition">Переход (Transition)</label>
                    <input type="text" class="form-input" id="node-transition" 
                           value="${node.transition || ''}" 
                           placeholder="fade, flash, dissolve">
                </div>

                <div class="form-group">
                    <label class="form-label" for="node-goto">Перейти к (Goto)</label>
                    <input type="text" class="form-input" id="node-goto" 
                           value="${node.goto || ''}" 
                           placeholder="Метка следующего узла">
                    <small style="color: var(--text-muted); font-size: 0.75rem;">
                        Игнорируется если есть выборы (choices)
                    </small>
                </div>

                <div class="form-group">
                    <label class="form-label">Варианты выбора (Choices)</label>
                    <div class="choices-editor" id="choices-editor">
                        ${this.renderChoices(node.choices || [])}
                    </div>
                    <button class="btn btn-secondary btn-add-choice" id="btn-add-choice">
                        + Добавить вариант
                    </button>
                </div>

                <div class="form-group" style="margin-top: 24px;">
                    <button class="btn btn-primary" id="btn-save-node" style="width: 100%;">
                        💾 Сохранить изменения
                    </button>
                </div>
            </div>
        `;

        this.attachListeners();
    },

    /**
     * Render choices list
     */
    renderChoices(choices) {
        if (!choices || choices.length === 0) {
            return '<p style="color: var(--text-muted); font-size: 0.875rem; margin: 0;">Нет вариантов выбора</p>';
        }

        return choices.map((choice, index) => `
            <div class="choice-item" data-choice-index="${index}">
                <input type="text" class="form-input choice-text" 
                       value="${choice.text || ''}" 
                       placeholder="Текст варианта">
                <input type="text" class="form-input choice-goto" 
                       value="${choice.goto || ''}" 
                       placeholder="Goto" 
                       style="width: 100px;">
                <button class="btn-remove" data-remove-choice="${index}">×</button>
            </div>
        `).join('');
    },

    /**
     * Attach event listeners to form elements
     */
    attachListeners() {
        // Save button
        document.getElementById('btn-save-node').addEventListener('click', () => {
            this.save();
        });

        // Add choice button
        document.getElementById('btn-add-choice').addEventListener('click', () => {
            if (!this.currentNode.choices) {
                this.currentNode.choices = [];
            }
            this.currentNode.choices.push({ text: '', goto: '' });

            // Generate unique choiceId if not exists
            if (!this.currentNode.choiceId) {
                this.currentNode.choiceId = `choice_${this.currentNodeIndex}`;
            }

            this.render();
        });

        // Remove choice buttons
        document.querySelectorAll('[data-remove-choice]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.removeChoice);
                this.currentNode.choices.splice(index, 1);

                // Remove choiceId if no choices left
                if (this.currentNode.choices.length === 0) {
                    delete this.currentNode.choiceId;
                    delete this.currentNode.choices;
                }

                this.render();
            });
        });

        // Auto-save on input change (debounced)
        const inputs = this.sidebarContent.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateFromForm();
            });
        });
    },

    /**
     * Update current node from form values
     */
    updateFromForm() {
        const getValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value : '';
        };

        // Update basic fields
        this.currentNode.label = getValue('node-label') || undefined;
        this.currentNode.speaker = getValue('node-speaker') || null;
        this.currentNode.text = getValue('node-text') || undefined;
        this.currentNode.background = getValue('node-background') || undefined;
        this.currentNode.music = getValue('node-music') || undefined;
        this.currentNode.transition = getValue('node-transition') || undefined;
        this.currentNode.goto = getValue('node-goto') || undefined;

        // Update choices
        const choiceItems = document.querySelectorAll('.choice-item');
        if (choiceItems.length > 0) {
            this.currentNode.choices = [];
            choiceItems.forEach((item) => {
                const text = item.querySelector('.choice-text').value;
                const goto = item.querySelector('.choice-goto').value;
                if (text || goto) {
                    this.currentNode.choices.push({ text, goto });
                }
            });

            if (this.currentNode.choices.length === 0) {
                delete this.currentNode.choices;
                delete this.currentNode.choiceId;
            }
        }

        // Clean up undefined values
        Object.keys(this.currentNode).forEach(key => {
            if (this.currentNode[key] === undefined || this.currentNode[key] === '') {
                delete this.currentNode[key];
            }
        });
    },

    /**
     * Save changes to the graph
     */
    save() {
        this.updateFromForm();

        // Update in graph
        GraphRenderer.updateNode(this.currentNodeIndex, this.currentNode);

        // Show toast
        App.showToast('success', '✓ Изменения сохранены');

        // Re-render to update type display
        this.render();
    }
};

// Export
if (typeof window !== 'undefined') {
    window.NodeEditor = NodeEditor;
}
