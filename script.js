const subjects = [
            // --- PRIMER AÑO ---
            { id: 'IC101', name: 'Matemática I', year: 1, reqReg: [], reqApr: [] },
            { id: 'IC102', name: 'Álgebra', year: 1, reqReg: [], reqApr: [] },
            { id: 'IC103', name: 'Algoritmos y Estructura de Datos', year: 1, reqReg: [], reqApr: [] },
            { id: 'IC111', name: 'Fundamentos de Informática', year: 1, reqReg: [], reqApr: [] },
            { id: 'IC112', name: 'Inglés Técnico I', year: 1, reqReg: [], reqApr: [] },
            { id: 'IC121', name: 'Sistemas de Representación', year: 1, reqReg: ['IC111'], reqApr: [] },
            { id: 'IC122', name: 'Química', year: 1, reqReg: [], reqApr: [] },
            
            // --- SEGUNDO AÑO ---
            { id: 'IC211', name: 'Matemática II', year: 2, reqReg: ['IC101', 'IC102'], reqApr: [] },
            { id: 'IC212', name: 'Física Mecánica', year: 2, reqReg: ['IC101', 'IC102'], reqApr: [] },
            { id: 'IC213', name: 'Fundamentos de Computación I', year: 2, reqReg: ['IC111'], reqApr: [] },
            { id: 'IC221', name: 'Arquitectura de Computadoras', year: 2, reqReg: ['IC111'], reqApr: [] },
            { id: 'IC222', name: 'Matemática III', year: 2, reqReg: ['IC211'], reqApr: [] },
            { id: 'IC223', name: 'Electricidad y Electromagnetismo', year: 2, reqReg: ['IC211', 'IC212'], reqApr: [] },
            { id: 'IC224', name: 'Programación', year: 2, reqReg: ['IC103', 'IC213'], reqApr: [] },

            // --- TERCER AÑO ---
            { id: 'IC311', name: 'Probabilidad y Estadística', year: 3, reqReg: ['IC211'], reqApr: ['IC101', 'IC102'] },
            { id: 'IC312', name: 'Circuitos Eléctricos', year: 3, reqReg: ['IC223'], reqApr: ['IC101', 'IC102'] },
            { id: 'IC313', name: 'Materiales y Dispositivos Electrónicos', year: 3, reqReg: ['IC122', 'IC223'], reqApr: ['IC101', 'IC102'] },
            { id: 'IC314', name: 'Organización Empresarial', year: 3, reqReg: ['IC211'], reqApr: ['IC111'] },
            { id: 'IC315', name: 'Sistemas Operativos', year: 3, reqReg: ['IC103', 'IC221'], reqApr: ['IC111'] },
            { id: 'IC321', name: 'Electrónica Analógica', year: 3, reqReg: ['IC313'], reqApr: [] },
            { id: 'IC322', name: 'Fundamentos de Computación II', year: 3, reqReg: ['IC213'], reqApr: ['IC103', 'IC111'] },
            { id: 'IC323', name: 'Comunicación de Datos', year: 3, reqReg: ['IC222', 'IC223'], reqApr: ['IC101', 'IC102'] },
            { id: 'IC324', name: 'Señales y Sistemas', year: 3, reqReg: ['IC222'], reqApr: ['IC101', 'IC102'] },

            // --- CUARTO AÑO ---
            { id: 'IC411', name: 'Sistemas Digitales', year: 4, reqReg: ['IC321'], reqApr: ['IC211', 'IC212', 'IC213'] },
            { id: 'IC412', name: 'Redes I', year: 4, reqReg: ['IC221', 'IC323'], reqApr: ['IC211', 'IC212', 'IC213'] },
            { id: 'IC413', name: 'Ingeniería de Software I', year: 4, reqReg: ['IC224', 'IC311', 'IC314'], reqApr: ['IC211', 'IC212', 'IC213'] },
            { id: 'IC414', name: 'Base de Datos', year: 4, reqReg: ['IC224'], reqApr: ['IC211', 'IC212', 'IC213'] },
            { id: 'IC415', name: 'Inteligencia Computacional', year: 4, reqReg: ['IC224', 'IC322', 'IC411'], reqApr: [] },
            { id: 'IC421', name: 'Redes II', year: 4, reqReg: ['IC412'], reqApr: ['IC221', 'IC224', 'IC323'] },
            { id: 'IC422', name: 'Sistemas Embebidos', year: 4, reqReg: ['IC323', 'IC411'], reqApr: ['IC221', 'IC222', 'IC223', 'IC224'] },
            { id: 'IC423', name: 'Ingeniería de Software II', year: 4, reqReg: ['IC413'], reqApr: ['IC221', 'IC222', 'IC223', 'IC224'] },
            { id: 'IC424', name: 'Sistemas de Control y Automatización', year: 4, reqReg: ['IC324', 'IC411'], reqApr: ['IC221', 'IC222', 'IC223', 'IC224'] },

            // --- QUINTO AÑO ---
            { id: 'IC511', name: 'Internet de las Cosas, Sensores y Redes', year: 5, reqReg: ['IC311', 'IC312', 'IC313', 'IC314', 'IC315', 'IC411', 'IC412', 'IC421', 'IC422'], reqApr: [] },
            { id: 'IC512', name: 'Procesamiento Digital de Señales', year: 5, reqReg: ['IC311', 'IC312', 'IC313', 'IC314', 'IC315', 'IC324', 'IC422'], reqApr: [] },
            { id: 'IC513', name: 'Economía', year: 5, reqReg: ['IC311', 'IC312', 'IC313', 'IC314', 'IC315'], reqApr: [] },
            { id: 'IC514', name: 'Higiene, Seguridad y Medio Ambiente', year: 5, reqReg: ['IC311', 'IC312', 'IC313', 'IC314', 'IC315'], reqApr: [] },
            { id: 'IC515', name: 'Gestión de Proyectos', year: 5, reqReg: ['IC311', 'IC312', 'IC313', 'IC314', 'IC315', 'IC413'], reqApr: [] },
            { id: 'IC521', name: 'Legislación', year: 5, reqReg: ['IC321', 'IC322', 'IC323', 'IC324'], reqApr: [] },
            { id: 'IC522', name: 'Proyecto Final Integrador', year: 5, reqReg: ['IC321', 'IC322', 'IC323', 'IC324', 'IC422', 'IC515'], reqApr: [] }
        ];

        let userProgress = JSON.parse(localStorage.getItem('ingCompProgreso')) || {};
        let currentEditingId = null;
        let isCheckingAvailability = false;

        const mapContainer = document.getElementById('map-container');
        const modalOverlay = document.getElementById('modal-overlay');
        const statusSelect = document.getElementById('status-select');
        const gradeInput = document.getElementById('grade-input');
        const btnCheckAvailable = document.getElementById('btn-check-available');
        const btnReset = document.getElementById('btn-reset');

        function updateStats() {
            const total = subjects.length;
            let approved = 0;
            let gradeSum = 0;
            let gradedCount = 0;

            subjects.forEach(subject => {
                const prog = userProgress[subject.id];
                if (prog && prog.status === 'aprobada') {
                    approved++;
                    if (prog.grade) {
                        gradeSum += parseFloat(prog.grade);
                        gradedCount++;
                    }
                }
            });

            const percent = Math.round((approved / total) * 100);
            const avg = gradedCount > 0 ? (gradeSum / gradedCount).toFixed(2) : '-';

            document.getElementById('stat-progress').innerText = `${percent}%`;
            document.getElementById('stat-approved').innerText = `${approved}/${total}`;
            document.getElementById('stat-avg').innerText = avg;
        }

        function initMap() {
            mapContainer.innerHTML = '';
            const years = [...new Set(subjects.map(s => s.year))].sort();

            years.forEach(year => {
                const col = document.createElement('div');
                col.className = 'year-column';
                col.innerHTML = `<div class="year-title">Año ${year}</div>`;
                
                const yearSubjects = subjects.filter(s => s.year === year);
                yearSubjects.forEach(subject => {
                    const card = createSubjectCard(subject);
                    col.appendChild(card);
                });
                
                mapContainer.appendChild(col);
            });

            updateStats();
        }

        function createSubjectCard(subject) {
            const card = document.createElement('div');
            card.className = 'subject-card';
            card.id = `card-${subject.id}`;
            card.dataset.id = subject.id;
            
            const progress = userProgress[subject.id] || { status: 'pendiente', grade: '' };
            if (progress.status !== 'pendiente') {
                card.classList.add(`status-${progress.status}`);
            }

            let gradeHTML = progress.grade && progress.status === 'aprobada' ? `<div class="subject-grade">${progress.grade}</div>` : '';
            let statusLabel = progress.status === 'pendiente' ? '' : ` - ${progress.status.toUpperCase()}`;

            card.innerHTML = `
                <div class="subject-code">${subject.id}${statusLabel}</div>
                <div class="subject-name">${subject.name}</div>
                ${gradeHTML}
            `;

            card.addEventListener('mouseenter', () => highlightConnections(subject.id));
            card.addEventListener('mouseleave', clearHighlights);
            card.addEventListener('click', () => openModal(subject));

            return card;
        }

        btnCheckAvailable.addEventListener('click', () => {
            isCheckingAvailability = !isCheckingAvailability;
            const allCards = document.querySelectorAll('.subject-card');
            
            if (isCheckingAvailability) {
                btnCheckAvailable.classList.add('active');
                btnCheckAvailable.innerText = "Limpiar vista de disponibles";
                
                allCards.forEach(card => card.classList.add('dimmed'));

                subjects.forEach(subject => {
                    const prog = userProgress[subject.id] || { status: 'pendiente' };
                    if (prog.status === 'pendiente' || prog.status === 'libre') {
                        if (canEnroll(subject)) {
                            const card = document.getElementById(`card-${subject.id}`);
                            if (card) {
                                card.classList.remove('dimmed');
                                card.classList.add('is-available');
                            }
                        }
                    }
                });
            } else {
                btnCheckAvailable.classList.remove('active');
                btnCheckAvailable.innerText = "Ver materias disponibles para cursar";
                clearHighlights();
            }
        });

        btnReset.addEventListener('click', () => {
            if(confirm("¿Estás seguro de que deseas borrar todo tu progreso? Esta acción no se puede deshacer.")) {
                userProgress = {};
                localStorage.removeItem('ingCompProgreso');
                initMap();
                if(isCheckingAvailability) btnCheckAvailable.click(); // Resetea la vista
            }
        });

        function canEnroll(subject) {
            for (let reqId of subject.reqReg) {
                const reqStatus = userProgress[reqId]?.status || 'pendiente';
                if (reqStatus !== 'regular' && reqStatus !== 'aprobada') {
                    return false;
                }
            }
            for (let reqId of subject.reqApr) {
                const reqStatus = userProgress[reqId]?.status || 'pendiente';
                if (reqStatus !== 'aprobada') {
                    return false;
                }
            }
            return true;
        }

        function highlightConnections(subjectId) {
            if(isCheckingAvailability) return;

            const subject = subjects.find(s => s.id === subjectId);
            const allCards = document.querySelectorAll('.subject-card');
            
            allCards.forEach(card => card.classList.add('dimmed'));
            document.getElementById(`card-${subjectId}`).classList.remove('dimmed');

            const allReqs = [...new Set([...subject.reqReg, ...subject.reqApr])];
            allReqs.forEach(reqId => {
                const reqCard = document.getElementById(`card-${reqId}`);
                if (reqCard) {
                    reqCard.classList.remove('dimmed');
                    reqCard.classList.add('is-prereq');
                }
            });

            subjects.forEach(s => {
                if (s.reqReg.includes(subjectId) || s.reqApr.includes(subjectId)) {
                    const depCard = document.getElementById(`card-${s.id}`);
                    if (depCard) {
                        depCard.classList.remove('dimmed');
                        depCard.classList.add('is-dependent');
                    }
                }
            });
        }

        function clearHighlights() {
            if(isCheckingAvailability) return;

            const allCards = document.querySelectorAll('.subject-card');
            allCards.forEach(card => {
                card.classList.remove('dimmed', 'is-prereq', 'is-dependent', 'is-available');
            });
        }

        function openModal(subject) {
            if(isCheckingAvailability) {
                btnCheckAvailable.click();
            }

            currentEditingId = subject.id;
            document.getElementById('modal-title').innerText = `${subject.id} - ${subject.name}`;
            
            const progress = userProgress[subject.id] || { status: 'pendiente', grade: '' };
            statusSelect.value = progress.status;
            gradeInput.value = progress.grade || '';
            
            gradeInput.disabled = (statusSelect.value !== 'aprobada');

            modalOverlay.style.display = 'flex';
        }

        statusSelect.addEventListener('change', (e) => {
            if(e.target.value === 'aprobada') {
                gradeInput.disabled = false;
            } else {
                gradeInput.disabled = true;
                gradeInput.value = '';
            }
        });

        function closeModal() {
            modalOverlay.style.display = 'none';
            currentEditingId = null;
        }

        document.getElementById('btn-cancel').addEventListener('click', closeModal);
        
        document.getElementById('btn-save').addEventListener('click', () => {
            if (currentEditingId) {
                userProgress[currentEditingId] = {
                    status: statusSelect.value,
                    grade: gradeInput.value
                };
                localStorage.setItem('ingCompProgreso', JSON.stringify(userProgress));
                initMap();
                closeModal();
            }
        });

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        initMap();