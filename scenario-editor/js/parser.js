/**
 * Scenario Parser
 * Parses and generates script.js format
 */

const ScenarioParser = {
    /**
     * Parse script.js content and extract SCRIPT array
     * @param {string} scriptText - Raw script.js file content
     * @returns {Object} Parsed data with script, backgrounds, music, etc.
     */
    parse(scriptText) {
        const result = {
            script: [],
            backgrounds: {},
            music: {},
            sfx: {},
            errors: []
        };

        try {
            // Method 1: Direct JavaScript evaluation (safest for valid JS)
            // Create a sandboxed context to extract the variables
            const extractedData = this.evaluateScript(scriptText);

            if (extractedData.SCRIPT) {
                result.script = extractedData.SCRIPT;
            }
            if (extractedData.BACKGROUNDS) {
                result.backgrounds = extractedData.BACKGROUNDS;
            }
            if (extractedData.MUSIC) {
                result.music = extractedData.MUSIC;
            }
            if (extractedData.SFX) {
                result.sfx = extractedData.SFX;
            }

            if (result.script.length === 0) {
                result.errors.push('Массив SCRIPT не найден или пустой');
            }

        } catch (error) {
            result.errors.push(`Ошибка парсинга: ${error.message}`);
            console.error('Parse error:', error);
        }

        return result;
    },

    /**
     * Evaluate script.js content and extract variables
     */
    evaluateScript(scriptText) {
        try {
            // Create a function that returns an object with all the consts
            // We wrap the script to capture the variables
            // IMPORTANT: No newline between 'return' and the IIFE to avoid ASI issues
            const wrappedScript = "(function() { " +
                scriptText +
                "\n return { " +
                "SCRIPT: typeof SCRIPT !== 'undefined' ? SCRIPT : [], " +
                "BACKGROUNDS: typeof BACKGROUNDS !== 'undefined' ? BACKGROUNDS : {}, " +
                "MUSIC: typeof MUSIC !== 'undefined' ? MUSIC : {}, " +
                "SFX: typeof SFX !== 'undefined' ? SFX : {} " +
                "}; })()";

            // Use Function constructor for safer eval
            const result = new Function("return " + wrappedScript)();
            return result;
        } catch (e) {
            console.error('Direct eval failed:', e);
            // Fallback to regex-based parsing
            return this.parseWithRegex(scriptText);
        }
    },

    /**
     * Fallback: Parse using regex (for when direct eval fails)
     */
    parseWithRegex(scriptText) {
        const result = {
            SCRIPT: [],
            BACKGROUNDS: {},
            MUSIC: {},
            SFX: {}
        };

        try {
            // Find SCRIPT array using bracket matching
            const scriptStart = scriptText.indexOf('const SCRIPT');
            if (scriptStart !== -1) {
                const arrayStart = scriptText.indexOf('[', scriptStart);
                if (arrayStart !== -1) {
                    const arrayContent = this.extractBracketContent(scriptText, arrayStart, '[', ']');
                    if (arrayContent) {
                        result.SCRIPT = this.parseArrayContent(arrayContent);
                    }
                }
            }

            // Find BACKGROUNDS
            const bgStart = scriptText.indexOf('const BACKGROUNDS');
            if (bgStart !== -1) {
                const objStart = scriptText.indexOf('{', bgStart);
                if (objStart !== -1) {
                    const objContent = this.extractBracketContent(scriptText, objStart, '{', '}');
                    if (objContent) {
                        result.BACKGROUNDS = this.parseObjectContent(objContent);
                    }
                }
            }

            // Find MUSIC
            const musicStart = scriptText.indexOf('const MUSIC');
            if (musicStart !== -1) {
                const objStart = scriptText.indexOf('{', musicStart);
                if (objStart !== -1) {
                    const objContent = this.extractBracketContent(scriptText, objStart, '{', '}');
                    if (objContent) {
                        result.MUSIC = this.parseObjectContent(objContent);
                    }
                }
            }

            // Find SFX
            const sfxStart = scriptText.indexOf('const SFX');
            if (sfxStart !== -1) {
                const objStart = scriptText.indexOf('{', sfxStart);
                if (objStart !== -1) {
                    const objContent = this.extractBracketContent(scriptText, objStart, '{', '}');
                    if (objContent) {
                        result.SFX = this.parseObjectContent(objContent);
                    }
                }
            }

        } catch (e) {
            console.error('Regex parse error:', e);
        }

        return result;
    },

    /**
     * Extract content between matching brackets
     */
    extractBracketContent(text, startIndex, openBracket, closeBracket) {
        let depth = 0;
        let inString = false;
        let stringChar = '';
        let endIndex = startIndex;

        for (let i = startIndex; i < text.length; i++) {
            const char = text[i];
            const prevChar = i > 0 ? text[i - 1] : '';

            // Handle strings
            if ((char === '"' || char === "'" || char === '`') && prevChar !== '\\') {
                if (!inString) {
                    inString = true;
                    stringChar = char;
                } else if (char === stringChar) {
                    inString = false;
                }
                continue;
            }

            if (inString) continue;

            // Handle comments
            if (char === '/' && text[i + 1] === '/') {
                // Skip to end of line
                while (i < text.length && text[i] !== '\n') i++;
                continue;
            }
            if (char === '/' && text[i + 1] === '*') {
                // Skip to end of block comment
                i += 2;
                while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
                i++; // Skip the closing /
                continue;
            }

            // Track brackets
            if (char === openBracket) depth++;
            if (char === closeBracket) depth--;

            if (depth === 0) {
                endIndex = i;
                break;
            }
        }

        return text.substring(startIndex, endIndex + 1);
    },

    /**
     * Parse array content string to actual array
     */
    parseArrayContent(content) {
        try {
            return new Function(`return ${content}`)();
        } catch (e) {
            console.error('Parse array content error:', e);
            return [];
        }
    },

    /**
     * Parse object content string to actual object
     */
    parseObjectContent(content) {
        try {
            return new Function(`return ${content}`)();
        } catch (e) {
            console.error('Parse object content error:', e);
            return {};
        }
    },

    /**
     * Convert parsed nodes back to script.js format
     * @param {Array} nodes - Array of node objects
     * @param {Object} config - Additional config (backgrounds, music, sfx)
     * @returns {string} Generated script.js content
     */
    generate(nodes, config = {}) {
        const lines = [];

        // Generate header comment
        lines.push('/**');
        lines.push(' * СЦЕНАРИЙ ВИЗУАЛЬНОЙ НОВЕЛЛЫ');
        lines.push(` * Экспортировано из Scenario Editor: ${new Date().toLocaleString('ru-RU')}`);
        lines.push(' */');
        lines.push('');

        // Generate SCRIPT array
        lines.push('const SCRIPT = [');

        nodes.forEach((node, index) => {
            lines.push(this.generateNode(node, index === nodes.length - 1));
        });

        lines.push('];');
        lines.push('');

        // Generate BACKGROUNDS
        if (config.backgrounds && Object.keys(config.backgrounds).length > 0) {
            lines.push('/**');
            lines.push(' * Фоны');
            lines.push(' */');
            lines.push('const BACKGROUNDS = {');
            lines.push(this.generateObjectContent(config.backgrounds));
            lines.push('};');
            lines.push('');
        }

        // Generate MUSIC
        if (config.music && Object.keys(config.music).length > 0) {
            lines.push('/**');
            lines.push(' * Музыкальные треки');
            lines.push(' */');
            lines.push('const MUSIC = {');
            lines.push(this.generateObjectContent(config.music));
            lines.push('};');
            lines.push('');
        }

        // Generate SFX
        if (config.sfx && Object.keys(config.sfx).length > 0) {
            lines.push('/**');
            lines.push(' * Звуковые эффекты');
            lines.push(' */');
            lines.push('const SFX = {');
            lines.push(this.generateObjectContent(config.sfx));
            lines.push('};');
            lines.push('');
        }

        return lines.join('\n');
    },

    /**
     * Generate a single node entry
     */
    generateNode(node, isLast) {
        const lines = [];
        const indent = '    ';

        lines.push(`${indent}{`);

        // Label (if exists)
        if (node.label) {
            lines.push(`${indent}    label: "${node.label}",`);
        }

        // Background
        if (node.background) {
            lines.push(`${indent}    background: "${node.background}",`);
        }

        // Transition
        if (node.transition) {
            lines.push(`${indent}    transition: "${node.transition}",`);
        }

        // Music
        if (node.music) {
            lines.push(`${indent}    music: "${node.music}",`);
        }

        // Characters
        if (node.characters && node.characters.length > 0) {
            lines.push(`${indent}    characters: [`);
            node.characters.forEach((char, i) => {
                const charLine = `${indent}        { name: "${char.name}", sprite: "${char.sprite}", position: "${char.position}" }`;
                lines.push(charLine + (i < node.characters.length - 1 ? ',' : ''));
            });
            lines.push(`${indent}    ],`);
        } else if (node.characters) {
            lines.push(`${indent}    characters: [],`);
        }

        // Speaker
        if (node.speaker !== undefined) {
            if (node.speaker === null) {
                lines.push(`${indent}    speaker: null,`);
            } else {
                lines.push(`${indent}    speaker: "${node.speaker}",`);
            }
        }

        // Text
        if (node.text) {
            const escapedText = node.text.replace(/"/g, '\\"');
            lines.push(`${indent}    text: "${escapedText}",`);
        }

        // Choice ID
        if (node.choiceId) {
            lines.push(`${indent}    choiceId: "${node.choiceId}",`);
        }

        // Choices
        if (node.choices && node.choices.length > 0) {
            lines.push(`${indent}    choices: [`);
            node.choices.forEach((choice, i) => {
                const escapedText = choice.text.replace(/"/g, '\\"');
                const choiceLine = `${indent}        { text: "${escapedText}", goto: "${choice.goto}" }`;
                lines.push(choiceLine + (i < node.choices.length - 1 ? ',' : ''));
            });
            lines.push(`${indent}    ]`);
        }

        // Goto (only if no choices)
        if (node.goto && (!node.choices || node.choices.length === 0)) {
            // Remove trailing comma from previous line and add goto
            const lastLine = lines[lines.length - 1];
            if (lastLine.endsWith(',')) {
                lines[lines.length - 1] = lastLine.slice(0, -1);
            }
            lines.push(`${indent}    goto: "${node.goto}"`);
        }

        // Clean up trailing commas
        const lastContentLine = lines[lines.length - 1];
        if (lastContentLine.endsWith(',')) {
            lines[lines.length - 1] = lastContentLine.slice(0, -1);
        }

        lines.push(`${indent}}${isLast ? '' : ','}`);

        return lines.join('\n');
    },

    /**
     * Generate object content for configs
     */
    generateObjectContent(obj) {
        const lines = [];
        const keys = Object.keys(obj);

        keys.forEach((key, index) => {
            const value = obj[key];
            const isLast = index === keys.length - 1;

            lines.push(`    ${key}: {`);

            const subKeys = Object.keys(value);
            subKeys.forEach((subKey, subIndex) => {
                const subValue = value[subKey];
                const isSubLast = subIndex === subKeys.length - 1;
                lines.push(`        ${subKey}: "${subValue}"${isSubLast ? '' : ','}`);
            });

            lines.push(`    }${isLast ? '' : ','}`);
        });

        return lines.join('\n');
    },

    /**
     * Build connection map from nodes
     * @param {Array} nodes - Array of node objects
     * @returns {Array} Connections array with {from, to, type}
     */
    buildConnections(nodes) {
        const connections = [];
        const labelToIndex = {};

        // Build label index map
        nodes.forEach((node, index) => {
            if (node.label) {
                labelToIndex[node.label] = index;
            }
        });

        // Find connections
        nodes.forEach((node, index) => {
            // Check goto
            if (node.goto) {
                const targetIndex = labelToIndex[node.goto];
                if (targetIndex !== undefined) {
                    connections.push({
                        from: index,
                        to: targetIndex,
                        type: 'goto',
                        label: node.goto
                    });
                }
            }

            // Check choices
            if (node.choices) {
                node.choices.forEach((choice, choiceIndex) => {
                    const targetIndex = labelToIndex[choice.goto];
                    if (targetIndex !== undefined) {
                        connections.push({
                            from: index,
                            to: targetIndex,
                            type: 'choice',
                            label: choice.text,
                            choiceIndex
                        });
                    }
                });
            }

            // Sequential connection (if no goto/choices and not last)
            if (!node.goto && !node.choices && index < nodes.length - 1) {
                // Check if next node is not a different label branch
                const nextNode = nodes[index + 1];
                if (!nextNode.label || index === 0) {
                    connections.push({
                        from: index,
                        to: index + 1,
                        type: 'sequential'
                    });
                }
            }
        });

        return connections;
    },

    /**
     * Get node type based on content
     */
    getNodeType(node, index) {
        if (node.label === 'start') return 'start';
        if (node.goto === 'END' || (node.text && node.text.includes('КОНЦОВКА'))) return 'end';
        if (node.choices && node.choices.length > 0) return 'choice';
        if (node.goto) return 'transition';
        return 'dialogue';
    }
};

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.ScenarioParser = ScenarioParser;
}
