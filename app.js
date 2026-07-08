document.addEventListener('DOMContentLoaded', () => {
    // 1. Tab Switching Logic
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const headerTitle = document.querySelector('.header h2');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');
            const stepName = item.querySelector('span:not(.step-num)').textContent;
            
            // Remove active classes
            navItems.forEach(n => n.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active classes
            item.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
            
            // Update Header Title
            headerTitle.textContent = `${item.querySelector('.step-num').textContent}. ${stepName}`;
        });
    });

    // 1.1 Preview File Switching (Step 3 - Context Engineering)
    const btnShowSpec = document.getElementById('btn-show-spec');
    const btnShowContext = document.getElementById('btn-show-context');
    const previewContextBody = document.getElementById('preview-context-body');

    const specContent = `# Spec Package (Especificación Funcional) - FastCredit

## 1. Reglas de Negocio (Business Rules)
* BR-FAST-01: El ingreso neto mensual extraído del PDF debe ser igual o superior a $1,200.00 USD para calificar.
* BR-FAST-02: La solicitud debe ser rechazada si el cliente está en listas de morosos de la central de riesgo (Buro de Crédito).
* BR-FAST-03: Solo se permiten archivos PDF con firmas digitales válidas para evitar fraudes documentales.

## 2. Requerimientos Funcionales
* RF-FAST-01: El sistema debe parsear archivos PDF de boletas de pago y extraer el sueldo neto de forma automática.
* RF-FAST-02: Integración con la API del buró de crédito para verificar antecedentes de morosidad en tiempo real.
* RF-FAST-03: Envío de alertas por correo electrónico al analista si el ingreso extraído no coincide con lo declarado.`;

    const contextContent = `# Context Package (Diseño Técnico) - FastCredit

## 1. Stack Tecnológico & Dependencias
* Runtime: Node.js v18 (LTS)
* Framework: Express v4.18.2
* Base de Datos: PostgreSQL v15 (AWS Aurora)
* Librería de parsing: pdf-parse ^1.1.1
* Cliente Postgres: pg-promise ^11.5.0

## 2. Modelo de Datos (Tabla solicitudes_credito)
* id: UUID (PK)
* cliente_id: VARCHAR(20) (Unique)
* boleta_pdf_url: VARCHAR(255)
* monto_solicitado: NUMERIC(10,2)
* ingreso_extraido: NUMERIC(10,2)
* score_buro: INTEGER
* estado_solicitud: VARCHAR(30) ('APROBADO', 'RECHAZADO', 'PENDIENTE_BURO')

## 3. Guardrails de Seguridad y Cumplimiento
* Validar MIME-type: estrictamente application/pdf.
* Encriptación AES-256 en reposo para campos financieros sensibles.
* Uso obligatorio de queries parametrizadas (evitar SQL Injection).
* Bloqueo de librerías GPL-3.0 en escaneos SCA de dependencias.`;

    if (btnShowSpec && btnShowContext && previewContextBody) {
        btnShowSpec.addEventListener('click', () => {
            btnShowSpec.style.color = 'var(--color-primary)';
            btnShowSpec.style.fontWeight = '600';
            btnShowContext.style.color = 'var(--text-muted)';
            btnShowContext.style.fontWeight = '400';
            previewContextBody.textContent = specContent;
        });

        btnShowContext.addEventListener('click', () => {
            btnShowContext.style.color = 'var(--color-primary)';
            btnShowContext.style.fontWeight = '600';
            btnShowSpec.style.color = 'var(--text-muted)';
            btnShowSpec.style.fontWeight = '400';
            previewContextBody.textContent = contextContent;
        });
    }

    // 1.2 Preview File Switching (Step 4)
    const btnShowSdu = document.getElementById('btn-show-sdu');
    const btnShowTasks = document.getElementById('btn-show-tasks');
    const previewOrchBody = document.getElementById('preview-orch-body');

    const sduContent = `# SDU-FAST-001 - Lector de PDF Gherkin

## 1. Criterios de Aceptación (Gherkin)
Característica: Extracción de ingresos desde PDF

  Escenario: Extracción exitosa de ingresos
    Dado que el cliente inicia la solicitud "FastCredit"
    Y carga un archivo PDF titulado "boleta_pago_valida.pdf"
    Cuando el microservicio analiza el texto
    Entonces el sistema debe extraer el valor "1850.00"
    Y el estado del pago debe actualizarse a "PENDIENTE_BURO"

  Escenario: Carga de archivo no válido
    Dado que el cliente inicia la solicitud "FastCredit"
    Cuando intenta cargar un archivo ".exe" de "3.5MB"
    Entonces el sistema debe bloquear la carga inmediatamente`;

    const tasksContent = `# Tasks (Hoja de Ruta Técnica) - SDU-FAST-001

## 1. Horizonte 1: Configuraciones (DevOps)
- \`[x]\` TSK-FAST-CFG-01: Scaffolding del proyecto Express y package.json
- \`[x]\` TSK-FAST-CFG-02: Configurar Git pre-commits locales de Husky
- \`[x]\` TSK-FAST-CFG-03: Setup de YAML de GitHub Actions con SonarQube

## 2. Horizonte 2: Fundamentos (Arquitectura)
- \`[x]\` TSK-FAST-FND-01: Scripts SQL de migración de base de datos Postgres solicitudes
- \`[x]\` TSK-FAST-FND-02: Escribir contrato OpenAPI en docs/swagger.yaml
- \`[x]\` TSK-FAST-FND-03: Conector SOAP Equifax dummy (Mock)

## 3. Horizonte 3: HU Detalle (Lógica)
- \`[/]\` TSK-FAST-HU-01-01: Parser de ingresos pdfService.js (pdf-parse)
- \`[/]\` TSK-FAST-HU-01-02: Pruebas unitarias Jest (TDD) en local
- \`[ ]\` TSK-FAST-HU-01-03: Controlador Express /cargar-boleta (MIME/2MB limits)
- \`[ ]\` TSK-FAST-HU-01-04: Automatizar Cucumber steps (BDD) en js`;

    if (btnShowSdu && btnShowTasks && previewOrchBody) {
        btnShowSdu.addEventListener('click', () => {
            btnShowSdu.style.color = 'var(--color-primary)';
            btnShowSdu.style.fontWeight = '600';
            btnShowTasks.style.color = 'var(--text-muted)';
            btnShowTasks.style.fontWeight = '400';
            previewOrchBody.textContent = sduContent;
        });

        btnShowTasks.addEventListener('click', () => {
            btnShowTasks.style.color = 'var(--color-primary)';
            btnShowTasks.style.fontWeight = '600';
            btnShowSdu.style.color = 'var(--text-muted)';
            btnShowSdu.style.fontWeight = '400';
            previewOrchBody.textContent = tasksContent;
        });
    }

    // 2. Interactive Pipeline Terminal Simulator (Step 6)
    const runPipelineBtn = document.getElementById('run-pipeline-btn');
    const terminalBody = document.getElementById('terminal-body');
    const terminalStatusDot = document.getElementById('terminal-status-dot');
    const checklistSection = document.getElementById('interactive-checklist-section');

    const pipelineLogs = [
        { text: 'LOG: Initializing DevSecOps pipeline on GitHub Actions...', delay: 400 },
        { text: 'LOG: Checkout repository branch feature/SDU-FAST-001-extract-income...', delay: 600 },
        { text: 'LOG: Setting up Node.js environment v18.16.0...', delay: 500 },
        { text: 'LOG: Executing Lint and Style Checkers...', delay: 400 },
        { text: 'LOG: Running "eslint src/**/*.js"...', delay: 700 },
        { text: 'LOG: ESLint verified: 0 errors, 0 warnings found. [STYLE OK]', delay: 400, color: 'var(--color-success)' },
        { text: 'LOG: Executing Unit Testing Suite (Jest - TDD)...', delay: 600 },
        { text: 'LOG: jest --config=jest.config.json --coverage', delay: 800 },
        { text: '  PASS  tests/unit/pdfService.test.js (8.4s)\n  PASS  tests/unit/userController.test.js (4.2s)', delay: 900 },
        { text: 'LOG: Tests Results: 15 passed, 15 total.\nLOG: Code Coverage: 92% (Required > 90%). [TESTS OK]', delay: 500, color: 'var(--color-success)' },
        { text: 'LOG: Launching SonarQube SAST Vulnerability Scanner...', delay: 800 },
        { text: 'LOG: Scanning code blocks for SQL Injections and XSS...', delay: 900 },
        { text: 'LOG: SonarQube results: 0 Critical, 0 High, 2 Medium vulnerabilities.\nLOG: Technical Debt: 2 hours. [SAST OK]', delay: 600, color: 'var(--color-success)' },
        { text: 'LOG: Launching OWASP Dependency-Check (SCA)...', delay: 800 },
        { text: 'LOG: Scanning package-lock.json for CVEs...', delay: 700 },
        { text: 'LOG: SCA report: 0 high-risk CVEs found, 1 patch update recommended (pg v8.11.1). [SCA OK]', delay: 400, color: 'var(--color-success)' },
        { text: 'LOG: Running License Compliance Check...', delay: 600 },
        { text: 'LOG: Crawling npm package licenses...', delay: 800 },
        { text: 'LOG: License crawler results: 100% Permissive (MIT/Apache 2.0). 0 Copyleft GPL/AGPL licenses found. [COMPLIANCE OK]', delay: 500, color: 'var(--color-success)' },
        { text: 'LOG: Pipeline DevSecOps verified successfully.', delay: 400, color: 'var(--color-success)' },
        { text: 'SUCCESS: PIPELINE DEVSECOPS IN GREEN. Artifacts ready for Governance audit.', delay: 500, color: 'var(--color-success)', bold: true }
    ];

    async function runPipeline() {
        runPipelineBtn.disabled = true;
        terminalBody.innerHTML = '';
        terminalStatusDot.classList.remove('active');
        terminalStatusDot.style.backgroundColor = 'var(--color-warning)';
        terminalStatusDot.style.boxShadow = '0 0 8px var(--color-warning)';
        
        for (const log of pipelineLogs) {
            await new Promise(resolve => setTimeout(resolve, log.delay));
            
            const line = document.createElement('div');
            line.style.whiteSpace = 'pre-wrap';
            line.style.marginBottom = '6px';
            if (log.color) line.style.color = log.color;
            if (log.bold) line.style.fontWeight = '700';
            
            line.textContent = log.text;
            terminalBody.appendChild(line);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }

        // Add blinking cursor at the end
        const cursor = document.createElement('span');
        cursor.className = 'terminal-cursor';
        terminalBody.appendChild(cursor);

        // Turn status dot green
        terminalStatusDot.classList.add('active');
        terminalStatusDot.style.backgroundColor = 'var(--color-success)';
        terminalStatusDot.style.boxShadow = '0 0 8px var(--color-success)';

        // Enable validation checklist section
        checklistSection.style.opacity = '1';
        checklistSection.style.pointerEvents = 'auto';
        runPipelineBtn.disabled = false;
    }

    if (runPipelineBtn) {
        runPipelineBtn.addEventListener('click', runPipeline);
    }

    // 3. Interactive Checklist and Signature Logic (Step 6)
    const checkItems = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    const signatureInput = document.getElementById('signature-input');
    const approveBtn = document.getElementById('approve-btn');
    const successOverlay = document.getElementById('success-overlay');
    const signatureOutput = document.getElementById('signature-output');

    function checkFormValidity() {
        const allChecked = Array.from(checkItems).every(item => item.checked);
        const nameEntered = signatureInput.value.trim().length > 0;
        approveBtn.disabled = !(allChecked && nameEntered);
    }

    checkItems.forEach(item => {
        item.addEventListener('change', () => {
            const card = item.closest('.checklist-item');
            if (item.checked) {
                card.classList.add('checked');
            } else {
                card.classList.remove('checked');
            }
            checkFormValidity();
        });
    });

    if (signatureInput) {
        signatureInput.addEventListener('input', checkFormValidity);
    }

    if (approveBtn) {
        approveBtn.addEventListener('click', () => {
            signatureOutput.textContent = signatureInput.value.trim();
            successOverlay.classList.add('show');
        });
    }

    // Reset overlay
    const closeOverlayBtn = document.getElementById('close-overlay-btn');
    if (closeOverlayBtn) {
        closeOverlayBtn.addEventListener('click', () => {
            successOverlay.classList.remove('show');
            // Reset form
            signatureInput.value = '';
            checkItems.forEach(item => {
                item.checked = false;
                item.closest('.checklist-item').classList.remove('checked');
            });
            approveBtn.disabled = true;
            checklistSection.style.opacity = '0.5';
            checklistSection.style.pointerEvents = 'none';
            terminalBody.innerHTML = 'Esperando ejecución del pipeline...';
            terminalStatusDot.classList.remove('active');
            terminalStatusDot.style.backgroundColor = 'var(--color-warning)';
            terminalStatusDot.style.boxShadow = '0 0 8px var(--color-warning)';
        });
    }
});
