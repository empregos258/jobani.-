// Dados completos de vagas por tipo
const jobsData = {
    basico: [
        {
            id: "b1",
            title: "Ajudante de Construção",
            company: "Construtora Nova Era",
            salary: "5,000 MZN",
            vacancies: 3,
            province: "Maputo",
            type: "Tempo Inteiro",
            posted: "há 2 horas",
            description: "Trabalho em equipe na construção civil, carregar materiais, auxiliar pedreiros.",
            package: "Básico",
            price: 399
        },
        {
            id: "b2",
            title: "Doméstica Residencial",
            company: "Família Silva",
            salary: "4,500 MZN",
            vacancies: 2,
            province: "Matola",
            type: "Tempo Inteiro",
            posted: "há 4 horas",
            description: "Limpeza da casa, lavar roupa, preparar refeições simples.",
            package: "Básico",
            price: 399
        },
        {
            id: "b3",
            title: "Vendedor Ambulante",
            company: "Auto-emprego",
            salary: "4,000 MZN + comissões",
            vacancies: 5,
            province: "Beira",
            type: "Tempo Inteiro",
            posted: "há 6 horas",
            description: "Venda de produtos diversos em locais públicos.",
            package: "Básico",
            price: 399
        },
        {
            id: "b4",
            title: "Auxiliar de Limpeza",
            company: "Empresa de Serviços",
            salary: "4,800 MZN",
            vacancies: 4,
            province: "Nampula",
            type: "Tempo Inteiro",
            posted: "há 8 horas",
            description: "Limpeza de escritórios e espaços comerciais.",
            package: "Básico",
            price: 399
        },
        {
            id: "b5",
            title: "Trabalhador Agrícola",
            company: "Fazenda Moderna",
            salary: "4,200 MZN",
            vacancies: 6,
            province: "Gaza",
            type: "Tempo Inteiro",
            posted: "há 10 horas",
            description: "Plantio, colheita e manutenção de cultivos.",
            package: "Básico",
            price: 399
        },
        {
            id: "b6",
            title: "Ajudante de Cozinha",
            company: "Restaurante Saboroso",
            salary: "4,500 MZN",
            vacancies: 2,
            province: "Inhambane",
            type: "Tempo Inteiro",
            posted: "há 12 horas",
            description: "Preparo de ingredientes e apoio aos cozinheiros.",
            package: "Básico",
            price: 399
        },
        {
            id: "b7",
            title: "Operário de Fábrica",
            company: "Indústria Moderna",
            salary: "5,200 MZN",
            vacancies: 8,
            province: "Sofala",
            type: "Tempo Inteiro",
            posted: "há 1 dia",
            description: "Operação de máquinas e linha de produção.",
            package: "Básico",
            price: 399
        },
        {
            id: "b8",
            title: "Servente de Pedreiro",
            company: "Construtora Progresso",
            salary: "4,800 MZN",
            vacancies: 3,
            province: "Zambézia",
            type: "Tempo Inteiro",
            posted: "há 1 dia",
            description: "Auxiliar em obras civis e preparo de materiais.",
            package: "Básico",
            price: 399
        },
        {
            id: "b9",
            title: "Lavador de Carros",
            company: "Lava-Jato Brilho",
            salary: "4,000 MZN",
            vacancies: 2,
            province: "Tete",
            type: "Tempo Inteiro",
            posted: "há 2 dias",
            description: "Limpeza e lavagem de veículos.",
            package: "Básico",
            price: 399
        },
        {
            id: "b10",
            title: "Ajudante de Armazém",
            company: "Distribuidora Comercial",
            salary: "4,500 MZN",
            vacancies: 4,
            province: "Manica",
            type: "Tempo Inteiro",
            posted: "há 2 dias",
            description: "Organização e movimentação de mercadorias.",
            package: "Básico",
            price: 399
        },
        {
            id: "b11",
            title: "Guarda de Segurança",
            company: "Empresa de Vigilância",
            salary: "5,500 MZN",
            vacancies: 5,
            province: "Cabo Delgado",
            type: "Tempo Inteiro",
            posted: "há 3 dias",
            description: "Vigilância de estabelecimentos comerciais.",
            package: "Básico",
            price: 399
        },
        {
            id: "b12",
            title: "Auxiliar de Jardinagem",
            company: "Serviços de Paisagismo",
            salary: "4,200 MZN",
            vacancies: 3,
            province: "Niassa",
            type: "Tempo Inteiro",
            posted: "há 3 dias",
            description: "Manutenção de jardins e áreas verdes.",
            package: "Básico",
            price: 399
        }
    ],
    formal: [
        {
            id: "f1",
            title: "Motorista Particular",
            company: "Família Fernandes",
            salary: "8,500 MZN",
            vacancies: 1,
            province: "Maputo",
            type: "Tempo Inteiro",
            posted: "há 1 hora",
            description: "Transporte de membros da família, cuidados com o veículo.",
            package: "Formal",
            price: 899
        },
        {
            id: "f2",
            title: "Secretária",
            company: "Escritório de Advocacia",
            salary: "12,000 MZN",
            vacancies: 1,
            province: "Matola",
            type: "Tempo Inteiro",
            posted: "há 3 horas",
            description: "Atendimento ao cliente, organização de documentos, agendamentos.",
            package: "Formal",
            price: 899
        },
        {
            id: "f3",
            title: "Assistente Administrativo",
            company: "Loja de Materiais de Construção",
            salary: "9,500 MZN",
            vacancies: 2,
            province: "Nampula",
            type: "Tempo Inteiro",
            posted: "há 5 horas",
            description: "Controle de estoque, atendimento ao cliente, apoio na gestão.",
            package: "Formal",
            price: 899
        }
    ],
    publico: [
        {
            id: "p1",
            title: "Auxiliar de Saúde",
            company: "Centro de Saúde Municipal",
            salary: "11,000 MZN",
            vacancies: 3,
            province: "Gaza",
            type: "Tempo Inteiro",
            posted: "há 1 dia",
            description: "Apoio aos profissionais de saúde, limpeza e organização do centro.",
            package: "Público",
            price: 599
        },
        {
            id: "p2",
            title: "Assistente Administrativo",
            company: "Escola Secundária",
            salary: "10,500 MZN",
            vacancies: 2,
            province: "Inhambane",
            type: "Tempo Inteiro",
            posted: "há 2 dias",
            description: "Gestão de documentos escolares, atendimento ao público.",
            package: "Público",
            price: 599
        },
        {
            id: "p3",
            title: "Guarda Municipal",
            company: "Câmara Municipal",
            salary: "12,500 MZN",
            vacancies: 5,
            province: "Sofala",
            type: "Tempo Inteiro",
            posted: "há 3 dias",
            description: "Vigilância de espaços públicos, apoio à comunidade.",
            package: "Público",
            price: 599
        }
    ]
};

// Dados completos de sucessos (pessoas contratadas)
const successStories = [
    {
        name: "Carlos M.",
        job: "Motorista Particular",
        salary: "8,500 MZN",
        province: "Maputo"
    },
    {
        name: "Ana J.",
        job: "Vendedora",
        salary: "5,200 MZN + comissões",
        province: "Nampula"
    },
    {
        name: "Pedro T.",
        job: "Ajudante de Construção",
        salary: "5,000 MZN",
        province: "Gaza"
    },
    {
        name: "Luísa S.",
        job: "Doméstica",
        salary: "4,500 MZN",
        province: "Matola"
    },
    {
        name: "João P.",
        job: "Operário de Fábrica",
        salary: "5,200 MZN",
        province: "Beira"
    },
    {
        name: "Maria K.",
        job: "Atendente",
        salary: "5,500 MZN",
        province: "Inhambane"
    }
];

let selectedJobType = null;
let selectedJob = null;
let selectedPaymentMethod = 'mpesa';

// Mostrar notificação
function showNotification() {
    const notification = document.getElementById('job-notification');
    if (notification) {
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }
}

function closeNotification() {
    const notification = document.getElementById('job-notification');
    if (notification) {
        notification.classList.remove('show');
    }
}

function showJobTypes() {
    hideAllSections();
    const section = document.getElementById('job-types-section');
    if (section) {
        section.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function showJobs(jobType) {
    selectedJobType = jobType;
    hideAllSections();
    
    let title = '';
    switch(jobType) {
        case 'basico': title = 'VAGAS <span>BÁSICAS</span>'; break;
        case 'formal': title = 'VAGAS <span>FORMAIS</span>'; break;
        case 'publico': title = 'VAGAS <span>PÚBLICAS</span>'; break;
    }
    
    const titleElement = document.getElementById('jobs-section-title');
    if (titleElement) {
        titleElement.innerHTML = title;
    }
    
    const section = document.getElementById('jobs-section');
    if (section) {
        section.style.display = 'block';
        loadJobs(jobType);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function loadJobs(jobType) {
    const container = document.getElementById('jobs-container');
    if (!container) return;

    container.innerHTML = '';
    
    const jobs = jobsData[jobType];
    if (!jobs) return;
    
    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = `job-card ${jobType}`;
        card.innerHTML = `
            <div class="job-header">
                <div class="job-title">
                    <h4>${job.title}</h4>
                    <p>${job.company}</p>
                </div>
                <div>
                    <span class="job-salary">${job.salary}</span>
                    <span class="job-vacancies">${job.vacancies} vagas</span>
                </div>
            </div>
            <div class="job-details">
                <span class="job-tag"><i class="fas fa-map-marker-alt"></i> ${job.province}</span>
                <span class="job-tag"><i class="fas fa-clock"></i> ${job.type}</span>
            </div>
            <div class="job-apply">
                <span class="job-posted"><i class="far fa-clock"></i> ${job.posted}</span>
                <button class="apply-btn" onclick="selectJob('${jobType}', '${job.id}')">Candidatar</button>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function selectJob(jobType, jobId) {
    const jobs = jobsData[jobType];
    if (!jobs) return;

    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    selectedJob = job;
    
    const jobInfo = document.getElementById('selected-job-info');
    if (jobInfo) {
        jobInfo.innerHTML = `
            <h4>${job.title}</h4>
            <p><strong>Empresa:</strong> ${job.company}</p>
            <p><strong>Salário:</strong> ${job.salary}</p>
            <p><strong>Localização:</strong> ${job.province}</p>
            <p><strong>Descrição:</strong> ${job.description}</p>
        `;
    }
    
    const paymentInfo = document.getElementById('payment-job-info');
    if (paymentInfo) {
        paymentInfo.innerHTML = `
            <h4>${job.title}</h4>
            <p><strong>Empresa:</strong> ${job.company}</p>
            <p><strong>Pacote:</strong> ${job.package}</p>
        `;
    }
    
    const paymentPackage = document.getElementById('payment-package');
    const paymentAmount = document.getElementById('payment-amount');
    const paymentTotal = document.getElementById('payment-total');
    
    if (paymentPackage) paymentPackage.textContent = job.package;
    if (paymentAmount) paymentAmount.textContent = job.price + ' MZN';
    if (paymentTotal) paymentTotal.textContent = job.price + ' MZN';
    
    hideAllSections();
    const applicationSection = document.getElementById('application-section');
    if (applicationSection) {
        applicationSection.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function showPayment() {
    const fullname = document.getElementById('fullname')?.value;
    const phone = document.getElementById('phone')?.value;
    const email = document.getElementById('email')?.value;
    const province = document.getElementById('province')?.value;
    
    const biFrontInput = document.getElementById('bi-front');
    const biBackInput = document.getElementById('bi-back');
    
    const biFront = biFrontInput?.files?.length || 0;
    const biBack = biBackInput?.files?.length || 0;
    
    if (!fullname || !phone || !email || !province || !biFront || !biBack) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    hideAllSections();
    const paymentSection = document.getElementById('payment-section');
    if (paymentSection) {
        paymentSection.style.display = 'block';
        updatePaymentInstructions();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('active');
    });
    
    event.currentTarget.classList.add('active');
    updatePaymentInstructions();
}

function updatePaymentInstructions() {
    const instructions = document.getElementById('payment-instructions');
    if (!instructions || !selectedJob) return;

    let html = '';
    const price = selectedJob.price;

    switch(selectedPaymentMethod) {
        case 'mpesa':
            html = `
                <div class="payment-method-instructions">
                    <h4><i class="fas fa-mobile-alt"></i> M-Pesa</h4>
                    <div class="steps">
                        <div class="step">
                            <span>1</span>
                            <p>Acesse <strong>M-Pesa</strong> no seu celular</p>
                        </div>
                        <div class="step">
                            <span>2</span>
                            <p>Selecione <strong>"Pagar com M-Pesa"</strong></p>
                        </div>
                        <div class="step">
                            <span>3</span>
                            <p>Digite o código: <strong>171717</strong></p>
                        </div>
                        <div class="step">
                            <span>4</span>
                            <p>Valor: <strong>${price} MZN</strong></p>
                        </div>
                        <div class="step">
                            <span>5</span>
                            <p>Confirme com seu PIN</p>
                        </div>
                    </div>
                    <div class="payment-note">
                        <i class="fas fa-info-circle"></i>
                        <p>O comprovativo será enviado automaticamente</p>
                    </div>
                </div>
            `;
            break;
            
        case 'e-mola':
            html = `
                <div class="payment-method-instructions">
                    <h4><i class="fas fa-wallet"></i> E-Mola</h4>
                    <div class="steps">
                        <div class="step">
                            <span>1</span>
                            <p>Acesse <strong>E-Mola</strong> no seu celular</p>
                        </div>
                        <div class="step">
                            <span>2</span>
                            <p>Selecione <strong>"Pagar Serviços"</strong></p>
                        </div>
                        <div class="step">
                            <span>3</span>
                            <p>Escolha <strong>"Empregos Online"</strong></p>
                        </div>
                        <div class="step">
                            <span>4</span>
                            <p>Valor: <strong>${price} MZN</strong></p>
                        </div>
                        <div class="step">
                            <span>5</span>
                            <p>Confirme com seu PIN</p>
                        </div>
                    </div>
                    <div class="payment-note">
                        <i class="fas fa-bolt"></i>
                        <p>Processamento instantâneo</p>
                    </div>
                </div>
            `;
            break;
            
        case 'visa':
            html = `
                <div class="payment-method-instructions">
                    <h4><i class="fab fa-cc-visa"></i> Cartão Visa</h4>
                    <form id="card-form">
                        <div class="form-group">
                            <label>Número do Cartão</label>
                            <input type="text" placeholder="0000 0000 0000 0000" maxlength="19" pattern="[0-9\s]{16,19}" required>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>Validade</label>
                                <input type="text" placeholder="MM/AA" maxlength="5" pattern="\d{2}/\d{2}" required>
                            </div>
                            <div class="form-group">
                                <label>CVV</label>
                                <input type="password" placeholder="123" maxlength="3" pattern="\d{3}" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Nome no Cartão</label>
                            <input type="text" placeholder="Como no cartão" required>
                        </div>
                        <div class="payment-amount-display">
                            <span>Valor a pagar:</span>
                            <strong>${price} MZN</strong>
                        </div>
                    </form>
                    <div class="payment-note">
                        <i class="fas fa-lock"></i>
                        <p>Seus dados são criptografados e processados com segurança</p>
                    </div>
                </div>
            `;
            break;
            
        case 'transferencia':
            html = `
                <div class="payment-method-instructions">
                    <h4><i class="fas fa-university"></i> Transferência Bancária</h4>
                    <div class="bank-details">
                        <div class="detail">
                            <span>Banco:</span>
                            <strong>Millennium BIM</strong>
                        </div>
                        <div class="detail">
                            <span>Nome:</span>
                            <strong>Empregos Online Lda</strong>
                        </div>
                        <div class="detail">
                            <span>NIB:</span>
                            <strong>1234.5678.9012.3456.7890.123</strong>
                        </div>
                        <div class="detail">
                            <span>Valor:</span>
                            <strong>${price} MZN</strong>
                        </div>
                    </div>
                    <div class="transfer-steps">
                        <div class="step">
                            <span>1</span>
                            <p>Faça a transferência com os dados acima</p>
                        </div>
                        <div class="step">
                            <span>2</span>
                            <p>Envie o comprovativo para <strong>pagamentos@empregos.co.mz</strong></p>
                        </div>
                        <div class="step">
                            <span>3</span>
                            <p>Inclua no assunto: <strong>Candidatura ${selectedJob.id}</strong></p>
                        </div>
                    </div>
                    <div class="payment-note">
                        <i class="fas fa-clock"></i>
                        <p>O processamento pode levar até 24h após envio do comprovativo</p>
                    </div>
                </div>
            `;
            break;
    }
    
    instructions.innerHTML = html;
}

function completePayment() {
    if (selectedPaymentMethod === 'visa') {
        const cardForm = document.getElementById('card-form');
        if (cardForm && !cardForm.checkValidity()) {
            alert('Por favor, preencha corretamente os dados do cartão!');
            return;
        }
    }
    
    const processingModal = document.createElement('div');
    processingModal.className = 'processing-modal';
    processingModal.innerHTML = `
        <div class="processing-content">
            <div class="spinner"></div>
            <h4>Processando pagamento via ${getPaymentMethodName(selectedPaymentMethod)}...</h4>
            <p>Por favor, aguarde</p>
        </div>
    `;
    document.body.appendChild(processingModal);
    
    setTimeout(() => {
        processingModal.remove();
        
        let message;
        switch(selectedPaymentMethod) {
            case 'transferencia':
                message = `Pagamento solicitado! Envie o comprovativo para pagamentos@empregos.co.mz com o assunto "Candidatura ${selectedJob.id}"`;
                break;
            default:
                message = 'Pagamento processado com sucesso! Sua candidatura foi enviada.';
        }
        
        alert(message);
        resetApplicationForm();
        showJobTypes();
    }, 3000);
}

function getPaymentMethodName(method) {
    const methods = {
        'mpesa': 'M-Pesa',
        'e-mola': 'E-Mola',
        'visa': 'Cartão Visa',
        'transferencia': 'Transferência Bancária'
    };
    return methods[method] || '';
}

function resetApplicationForm() {
    const fullname = document.getElementById('fullname');
    const phone = document.getElementById('phone');
    const email = document.getElementById('email');
    const province = document.getElementById('province');
    const experience = document.getElementById('experience');
    const biFrontBox = document.getElementById('bi-front-box');
    const biBackBox = document.getElementById('bi-back-box');
    const cvBox = document.getElementById('cv-box');
    
    if (fullname) fullname.value = '';
    if (phone) phone.value = '';
    if (email) email.value = '';
    if (province) province.value = '';
    if (experience) experience.value = '';
    
    if (biFrontBox) {
        biFrontBox.innerHTML = `
            <i class="fas fa-camera"></i>
            <p>Clique para enviar</p>
        `;
    }
    
    if (biBackBox) {
        biBackBox.innerHTML = `
            <i class="fas fa-camera"></i>
            <p>Clique para enviar</p>
        `;
    }
    
    if (cvBox) {
        cvBox.innerHTML = `
            <i class="fas fa-file-pdf"></i>
            <p>Clique para enviar seu currículo</p>
        `;
    }
}

function backToJobTypes() {
    hideAllSections();
    const section = document.getElementById('job-types-section');
    if (section) {
        section.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function backToJobs() {
    hideAllSections();
    const section = document.getElementById('jobs-section');
    if (section) {
        section.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function backToApplication() {
    hideAllSections();
    const section = document.getElementById('application-section');
    if (section) {
        section.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function hideAllSections() {
    const sections = [
        'home-section',
        'job-types-section',
        'jobs-section',
        'application-section',
        'payment-section'
    ];
    
    sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            section.style.display = 'none';
        }
    });
}

function setupFileUploads() {
    document.querySelectorAll('.upload-box').forEach(box => {
        const input = box.querySelector('input[type="file"]');
        if (!input) return;
        
        box.addEventListener('click', () => input.click());
        
        input.addEventListener('change', function() {
            if (this.files.length) {
                box.innerHTML = `
                    <i class="fas fa-check-circle" style="color: var(--success)"></i>
                    <p>${this.files[0].name}</p>
                    <small>Clique para alterar</small>
                `;
            }
        });
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace(/,/g, '');
        const increment = target / speed;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + increment).toLocaleString();
            setTimeout(animateCounters, 1);
        } else {
            counter.innerText = target.toLocaleString();
        }
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    hideAllSections();
    const homeSection = document.getElementById('home-section');
    if (homeSection) {
        homeSection.style.display = 'flex';
    }
    
    setTimeout(showNotification, 3000);
    
    animateCounters();
    setupFileUploads();
});