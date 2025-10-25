// Enterprise Support Prompt Library - JavaScript
class PromptLibrary {
    constructor() {
        this.prompts = this.loadPrompts();
        this.categories = this.loadCategories();
        this.currentTab = 'library';
        this.editingPromptId = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDefaultData();
        this.renderPrompts();
        this.renderCategories();
        this.updateAnalytics();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Search and filters
        document.getElementById('searchInput').addEventListener('input', () => {
            this.renderPrompts();
        });

        document.getElementById('categoryFilter').addEventListener('change', () => {
            this.renderPrompts();
        });

        document.getElementById('priorityFilter').addEventListener('change', () => {
            this.renderPrompts();
        });

        document.getElementById('clearFilters').addEventListener('click', () => {
            this.clearFilters();
        });

        // Form submission
        document.getElementById('promptForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.savePrompt();
        });

        // Category management
        document.getElementById('addCategory').addEventListener('click', () => {
            this.addCategory();
        });

        // Modal controls
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('copyPrompt').addEventListener('click', () => {
            this.copyPrompt();
        });

        document.getElementById('editPrompt').addEventListener('click', () => {
            this.editPrompt();
        });

        document.getElementById('deletePrompt').addEventListener('click', () => {
            this.deletePrompt();
        });

        // Export/Import
        document.getElementById('exportPrompts').addEventListener('click', () => {
            this.exportPrompts();
        });

        document.getElementById('importPrompts').addEventListener('click', () => {
            document.getElementById('importFile').click();
        });

        document.getElementById('importFile').addEventListener('change', (e) => {
            this.importPrompts(e.target.files[0]);
        });

        // Preview functionality
        document.getElementById('previewPrompt').addEventListener('click', () => {
            this.previewPrompt();
        });

        // Close modal on outside click
        document.getElementById('promptModal').addEventListener('click', (e) => {
            if (e.target.id === 'promptModal') {
                this.closeModal();
            }
        });
    }

    switchTab(tabName) {
        // Update active tab
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update active content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        this.currentTab = tabName;

        // Update content based on tab
        if (tabName === 'library') {
            this.renderPrompts();
        } else if (tabName === 'categories') {
            this.renderCategories();
        } else if (tabName === 'analytics') {
            this.updateAnalytics();
        }
    }

    loadDefaultData() {
        if (this.prompts.length === 0) {
            this.prompts = [
                {
                    id: '1',
                    title: 'Customer Billing Inquiry',
                    category: 'Billing',
                    priority: 'high',
                    description: 'Template for handling customer billing questions and disputes',
                    template: 'I understand you have concerns about your billing. Let me help you resolve this issue.\n\nCustomer: {customer_name}\nAccount: {account_number}\nIssue: {billing_issue}\nAmount: ${amount}\n\nPlease provide the following information:\n1. Your account number\n2. The specific billing period in question\n3. Any supporting documentation\n\nI will investigate this matter and provide you with a detailed explanation within 24 hours.',
                    variables: 'customer_name,account_number,billing_issue,amount',
                    tags: 'billing,dispute,urgent',
                    createdAt: new Date().toISOString(),
                    usageCount: 0
                },
                {
                    id: '2',
                    title: 'Technical Support Escalation',
                    category: 'Technical',
                    priority: 'high',
                    description: 'Escalation template for complex technical issues',
                    template: 'This technical issue requires escalation to our senior support team.\n\nIssue Summary:\n- Customer: {customer_name}\n- Problem: {technical_issue}\n- Severity: {severity_level}\n- Impact: {business_impact}\n- Steps Taken: {troubleshooting_steps}\n\nEscalation Reason: {escalation_reason}\n\nNext Steps:\n1. Senior technician will contact customer within 2 hours\n2. Priority level: {priority_level}\n3. Expected resolution time: {resolution_timeframe}',
                    variables: 'customer_name,technical_issue,severity_level,business_impact,troubleshooting_steps,escalation_reason,priority_level,resolution_timeframe',
                    tags: 'technical,escalation,urgent',
                    createdAt: new Date().toISOString(),
                    usageCount: 0
                },
                {
                    id: '3',
                    title: 'Product Feature Request',
                    category: 'Product',
                    priority: 'medium',
                    description: 'Template for collecting and documenting product feature requests',
                    template: 'Thank you for your feature request! We value your input and will carefully consider your suggestion.\n\nFeature Request Details:\n- Requested by: {customer_name}\n- Company: {company_name}\n- Feature: {feature_description}\n- Use Case: {use_case}\n- Business Impact: {business_impact}\n- Priority: {customer_priority}\n\nNext Steps:\n1. Your request has been logged in our product backlog\n2. Our product team will review and prioritize this feature\n3. You will receive updates on the status of your request\n4. Expected timeline: {timeline_estimate}',
                    variables: 'customer_name,company_name,feature_description,use_case,business_impact,customer_priority,timeline_estimate',
                    tags: 'product,feature,enhancement',
                    createdAt: new Date().toISOString(),
                    usageCount: 0
                },
                {
                    id: '4',
                    title: 'Account Cancellation',
                    category: 'Account Management',
                    priority: 'high',
                    description: 'Template for handling account cancellation requests',
                    template: 'I understand you wish to cancel your account. Before we proceed, let me see if there\'s anything we can do to address your concerns.\n\nAccount Details:\n- Customer: {customer_name}\n- Account: {account_number}\n- Reason for cancellation: {cancellation_reason}\n- Service period: {service_period}\n\nRetention Options:\n1. Discount offer: {discount_offer}\n2. Feature upgrade: {feature_upgrade}\n3. Extended trial: {trial_extension}\n\nIf you still wish to proceed with cancellation:\n- Effective date: {cancellation_date}\n- Refund amount: ${refund_amount}\n- Data retention: {data_retention_policy}',
                    variables: 'customer_name,account_number,cancellation_reason,service_period,discount_offer,feature_upgrade,trial_extension,cancellation_date,refund_amount,data_retention_policy',
                    tags: 'cancellation,retention,account',
                    createdAt: new Date().toISOString(),
                    usageCount: 0
                },
                {
                    id: '5',
                    title: 'Security Incident Response',
                    category: 'Security',
                    priority: 'high',
                    description: 'Template for responding to security-related incidents',
                    template: 'SECURITY INCIDENT RESPONSE\n\nIncident Details:\n- Customer: {customer_name}\n- Incident Type: {incident_type}\n- Severity: {severity_level}\n- Detection Time: {detection_time}\n- Affected Systems: {affected_systems}\n\nImmediate Actions Taken:\n1. Incident logged and assigned case number: {case_number}\n2. Security team notified\n3. Affected accounts secured\n4. Investigation initiated\n\nCustomer Communication:\n- Incident reported to customer\n- Security measures explained\n- Next steps outlined\n- Contact information provided\n\nFollow-up Actions:\n- Root cause analysis\n- Security audit\n- Prevention measures\n- Customer notification of resolution',
                    variables: 'customer_name,incident_type,severity_level,detection_time,affected_systems,case_number',
                    tags: 'security,incident,urgent',
                    createdAt: new Date().toISOString(),
                    usageCount: 0
                }
            ];
            this.savePrompts();
        }

        if (this.categories.length === 0) {
            this.categories = ['Billing', 'Technical', 'Product', 'Account Management', 'Security', 'General Support'];
            this.saveCategories();
        }
    }

    renderPrompts() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const priorityFilter = document.getElementById('priorityFilter').value;

        let filteredPrompts = this.prompts.filter(prompt => {
            const matchesSearch = prompt.title.toLowerCase().includes(searchTerm) ||
                                prompt.description.toLowerCase().includes(searchTerm) ||
                                prompt.template.toLowerCase().includes(searchTerm) ||
                                prompt.tags.toLowerCase().includes(searchTerm);
            
            const matchesCategory = !categoryFilter || prompt.category === categoryFilter;
            const matchesPriority = !priorityFilter || prompt.priority === priorityFilter;

            return matchesSearch && matchesCategory && matchesPriority;
        });

        const promptsGrid = document.getElementById('promptsGrid');
        
        if (filteredPrompts.length === 0) {
            promptsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No prompts found</h3>
                    <p>Try adjusting your search criteria or create a new prompt.</p>
                </div>
            `;
            return;
        }

        promptsGrid.innerHTML = filteredPrompts.map(prompt => `
            <div class="prompt-card fade-in" onclick="promptLibrary.openPrompt('${prompt.id}')">
                <div class="prompt-header">
                    <div>
                        <h3 class="prompt-title">${prompt.title}</h3>
                        <span class="prompt-category">${prompt.category}</span>
                    </div>
                    <span class="priority-badge priority-${prompt.priority}">${prompt.priority}</span>
                </div>
                <p class="prompt-description">${prompt.description}</p>
                <div class="prompt-preview">${this.truncateText(prompt.template, 150)}</div>
                <div class="prompt-tags">
                    ${prompt.tags.split(',').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}
                </div>
                <div class="prompt-footer">
                    <span class="usage-count">Used ${prompt.usageCount} times</span>
                    <span class="created-date">${new Date(prompt.createdAt).toLocaleDateString()}</span>
                </div>
            </div>
        `).join('');

        this.updateCategoryFilter();
    }

    updateCategoryFilter() {
        const categoryFilter = document.getElementById('categoryFilter');
        const promptCategory = document.getElementById('promptCategory');
        
        const categories = [...new Set(this.prompts.map(p => p.category))];
        
        [categoryFilter, promptCategory].forEach(select => {
            const currentValue = select.value;
            select.innerHTML = select.id === 'categoryFilter' ? 
                '<option value="">All Categories</option>' : 
                '<option value="">Select Category</option>';
            
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                select.appendChild(option);
            });
            
            select.value = currentValue;
        });
    }

    openPrompt(promptId) {
        const prompt = this.prompts.find(p => p.id === promptId);
        if (!prompt) return;

        // Increment usage count
        prompt.usageCount++;
        this.savePrompts();

        document.getElementById('modalTitle').textContent = prompt.title;
        document.getElementById('promptPreview').innerHTML = `
            <div class="prompt-meta">
                <span class="prompt-category">${prompt.category}</span>
                <span class="priority-badge priority-${prompt.priority}">${prompt.priority}</span>
            </div>
            <div class="prompt-description">${prompt.description}</div>
            <div class="prompt-template">
                <h4>Template:</h4>
                <pre>${prompt.template}</pre>
            </div>
            ${prompt.variables ? `
                <div class="prompt-variables">
                    <h4>Variables:</h4>
                    <p>${prompt.variables}</p>
                </div>
            ` : ''}
            <div class="prompt-tags">
                <h4>Tags:</h4>
                ${prompt.tags.split(',').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}
            </div>
        `;

        // Store current prompt ID for edit/delete operations
        this.currentPromptId = promptId;

        document.getElementById('promptModal').classList.add('active');
    }

    closeModal() {
        document.getElementById('promptModal').classList.remove('active');
        this.currentPromptId = null;
    }

    copyPrompt() {
        const prompt = this.prompts.find(p => p.id === this.currentPromptId);
        if (!prompt) return;

        navigator.clipboard.writeText(prompt.template).then(() => {
            // Show success message
            const btn = document.getElementById('copyPrompt');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            btn.style.background = '#28a745';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 2000);
        });
    }

    editPrompt() {
        const prompt = this.prompts.find(p => p.id === this.currentPromptId);
        if (!prompt) return;

        this.editingPromptId = prompt.id;
        this.populateForm(prompt);
        this.switchTab('create');
        this.closeModal();
    }

    deletePrompt() {
        if (!confirm('Are you sure you want to delete this prompt?')) return;

        this.prompts = this.prompts.filter(p => p.id !== this.currentPromptId);
        this.savePrompts();
        this.closeModal();
        this.renderPrompts();
        this.updateAnalytics();
    }

    populateForm(prompt) {
        document.getElementById('promptTitle').value = prompt.title;
        document.getElementById('promptCategory').value = prompt.category;
        document.getElementById('promptPriority').value = prompt.priority;
        document.getElementById('promptDescription').value = prompt.description;
        document.getElementById('promptTemplate').value = prompt.template;
        document.getElementById('promptVariables').value = prompt.variables || '';
        document.getElementById('promptTags').value = prompt.tags || '';
    }

    savePrompt() {
        const formData = {
            title: document.getElementById('promptTitle').value,
            category: document.getElementById('promptCategory').value,
            priority: document.getElementById('promptPriority').value,
            description: document.getElementById('promptDescription').value,
            template: document.getElementById('promptTemplate').value,
            variables: document.getElementById('promptVariables').value,
            tags: document.getElementById('promptTags').value
        };

        if (!formData.title || !formData.category || !formData.template) {
            alert('Please fill in all required fields.');
            return;
        }

        if (this.editingPromptId) {
            // Update existing prompt
            const promptIndex = this.prompts.findIndex(p => p.id === this.editingPromptId);
            this.prompts[promptIndex] = {
                ...this.prompts[promptIndex],
                ...formData
            };
            this.editingPromptId = null;
        } else {
            // Create new prompt
            const newPrompt = {
                id: Date.now().toString(),
                ...formData,
                createdAt: new Date().toISOString(),
                usageCount: 0
            };
            this.prompts.push(newPrompt);
        }

        this.savePrompts();
        this.clearForm();
        this.switchTab('library');
        this.renderPrompts();
        this.updateAnalytics();
    }

    clearForm() {
        document.getElementById('promptForm').reset();
        this.editingPromptId = null;
    }

    previewPrompt() {
        const template = document.getElementById('promptTemplate').value;
        if (!template) {
            alert('Please enter a prompt template first.');
            return;
        }

        const preview = document.getElementById('promptPreview');
        preview.innerHTML = `
            <div class="prompt-template">
                <h4>Preview:</h4>
                <pre>${template}</pre>
            </div>
        `;

        document.getElementById('promptModal').classList.add('active');
    }

    addCategory() {
        const categoryInput = document.getElementById('newCategory');
        const categoryName = categoryInput.value.trim();

        if (!categoryName) {
            alert('Please enter a category name.');
            return;
        }

        if (this.categories.includes(categoryName)) {
            alert('Category already exists.');
            return;
        }

        this.categories.push(categoryName);
        this.saveCategories();
        categoryInput.value = '';
        this.renderCategories();
        this.updateCategoryFilter();
    }

    renderCategories() {
        const categoriesList = document.getElementById('categoriesList');
        
        categoriesList.innerHTML = this.categories.map(category => {
            const count = this.prompts.filter(p => p.category === category).length;
            return `
                <div class="category-item">
                    <div>
                        <div class="category-name">${category}</div>
                        <div class="category-count">${count} prompts</div>
                    </div>
                    <button class="btn btn-danger" onclick="promptLibrary.removeCategory('${category}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');
    }

    removeCategory(categoryName) {
        if (!confirm(`Are you sure you want to remove the "${categoryName}" category? This will affect all prompts in this category.`)) {
            return;
        }

        this.categories = this.categories.filter(c => c !== categoryName);
        this.saveCategories();
        this.renderCategories();
        this.updateCategoryFilter();
    }

    updateAnalytics() {
        document.getElementById('totalPrompts').textContent = this.prompts.length;
        document.getElementById('totalCategories').textContent = this.categories.length;
        document.getElementById('highPriorityPrompts').textContent = this.prompts.filter(p => p.priority === 'high').length;
        
        // Find most used category
        const categoryUsage = {};
        this.prompts.forEach(prompt => {
            categoryUsage[prompt.category] = (categoryUsage[prompt.category] || 0) + prompt.usageCount;
        });
        
        const mostUsedCategory = Object.keys(categoryUsage).reduce((a, b) => 
            categoryUsage[a] > categoryUsage[b] ? a : b, 'None');
        
        document.getElementById('mostUsedCategory').textContent = mostUsedCategory;
    }

    clearFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('categoryFilter').value = '';
        document.getElementById('priorityFilter').value = '';
        this.renderPrompts();
    }

    exportPrompts() {
        const data = {
            prompts: this.prompts,
            categories: this.categories,
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `prompt-library-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importPrompts(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.prompts && Array.isArray(data.prompts)) {
                    this.prompts = data.prompts;
                    this.savePrompts();
                }
                
                if (data.categories && Array.isArray(data.categories)) {
                    this.categories = data.categories;
                    this.saveCategories();
                }
                
                this.renderPrompts();
                this.renderCategories();
                this.updateAnalytics();
                this.updateCategoryFilter();
                
                alert('Prompts imported successfully!');
            } catch (error) {
                alert('Error importing file. Please check the file format.');
            }
        };
        reader.readAsText(file);
    }

    truncateText(text, maxLength) {
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    }

    // Local Storage Methods
    loadPrompts() {
        const saved = localStorage.getItem('enterprisePromptLibrary');
        return saved ? JSON.parse(saved) : [];
    }

    savePrompts() {
        localStorage.setItem('enterprisePromptLibrary', JSON.stringify(this.prompts));
    }

    loadCategories() {
        const saved = localStorage.getItem('enterprisePromptCategories');
        return saved ? JSON.parse(saved) : [];
    }

    saveCategories() {
        localStorage.setItem('enterprisePromptCategories', JSON.stringify(this.categories));
    }
}

// Initialize the application
let promptLibrary;
document.addEventListener('DOMContentLoaded', () => {
    promptLibrary = new PromptLibrary();
});
