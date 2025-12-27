/**
 * Main Application
 * Initializes and coordinates all modules
 */

const App = {
    /**
     * Initialize the application
     */
    init() {
        GraphRenderer.init();
        NodeEditor.init();
        this.setupEventListeners();

        console.log('📖 Scenario Editor initialized');
    },

    /**
     * Setup global event listeners
     */
    setupEventListeners() {
        // Import buttons
        document.getElementById('btn-import').addEventListener('click', () => {
            this.showModal('import-modal');
        });

        document.getElementById('btn-import-empty').addEventListener('click', () => {
            this.showModal('import-modal');
        });

        // Import confirm
        document.getElementById('btn-import-confirm').addEventListener('click', () => {
            this.handleImport();
        });

        // Export button
        document.getElementById('btn-export').addEventListener('click', () => {
            this.handleExport();
        });

        // Copy button
        document.getElementById('btn-copy').addEventListener('click', () => {
            this.handleCopy();
        });

        // Modal close buttons
        document.querySelectorAll('.modal-close, [data-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modalId = e.target.dataset.modal || e.target.closest('[data-modal]')?.dataset.modal;
                if (modalId) {
                    this.hideModal(modalId);
                }
            });
        });

        // Close modal on backdrop click
        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Escape closes modals
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(modal => {
                    modal.classList.remove('active');
                });
            }

            // Ctrl+S saves current node
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                if (NodeEditor.currentNodeIndex !== null) {
                    NodeEditor.save();
                }
            }

            // Ctrl+E exports
            if (e.ctrlKey && e.key === 'e') {
                e.preventDefault();
                this.handleExport();
            }

            // Ctrl+I imports
            if (e.ctrlKey && e.key === 'i') {
                e.preventDefault();
                this.showModal('import-modal');
            }
        });
    },

    /**
     * Show a modal
     */
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');

            // Focus first input
            const input = modal.querySelector('textarea, input');
            if (input) {
                setTimeout(() => input.focus(), 100);
            }
        }
    },

    /**
     * Hide a modal
     */
    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    },

    /**
     * Handle import action
     */
    handleImport() {
        const input = document.getElementById('import-input');
        const content = input.value.trim();

        if (!content) {
            this.showToast('error', 'Введите содержимое script.js');
            return;
        }

        try {
            const parsed = ScenarioParser.parse(content);

            if (parsed.errors.length > 0) {
                this.showToast('warning', parsed.errors.join(', '));
            }

            if (parsed.script.length === 0) {
                this.showToast('error', 'Не удалось найти массив SCRIPT');
                return;
            }

            GraphRenderer.load(parsed);
            this.hideModal('import-modal');
            this.showToast('success', `✓ Импортировано ${parsed.script.length} узлов`);

            // Clear input for next time
            input.value = '';

        } catch (error) {
            console.error('Import error:', error);
            this.showToast('error', `Ошибка парсинга: ${error.message}`);
        }
    },

    /**
     * Handle export action
     */
    handleExport() {
        const nodes = GraphRenderer.getNodes();
        const config = GraphRenderer.getConfig();

        if (nodes.length === 0) {
            this.showToast('warning', 'Нет узлов для экспорта');
            return;
        }

        const output = ScenarioParser.generate(nodes, config);

        document.getElementById('export-output').value = output;
        this.showModal('export-modal');
    },

    /**
     * Handle copy action
     */
    handleCopy() {
        const output = document.getElementById('export-output');
        output.select();
        document.execCommand('copy');

        this.showToast('success', '✓ Скопировано в буфер обмена');
    },

    /**
     * Show toast notification
     */
    showToast(type, message) {
        const container = document.getElementById('toast-container');

        const icons = {
            success: '✓',
            error: '✗',
            warning: '⚠',
            info: 'ℹ'
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || ''}</span>
            <span class="toast-message">${message}</span>
        `;

        container.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'toast-in 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Export
if (typeof window !== 'undefined') {
    window.App = App;
}
