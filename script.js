
 // ==========================================
 // BALAJI N - PERSONAL PORTFOLIO
 // ==========================================

 // Update your contact details
 const contact = {
     email: '',
     github: '',
     linkedin: ''
 };

 // Technical Skills
 const skills = [
     ['Programming', 'Java · OOP · Collections', 'Python', 'JavaScript', 'C'],
     ['Web development', 'HTML · CSS', 'PHP', 'Responsive UI'],
     ['Databases', 'MySQL', 'MongoDB', 'PostgreSQL'],
     ['Data & tools', 'Pandas · NumPy', 'Matplotlib · Power BI · Excel', 'OpenCV', 'Git · GitHub · VS Code']
 ];

 // Portfolio Projects
 const projects = [
     [
         'Seminar Hall Booking',
         'Web',
         'Hall discovery, booking workflows, approval and admin management.',
         ['Node.js', 'Databases']
     ],
     [
         'Virtual Classroom',
         'Web',
         'Role-based learning dashboards, authentication and resource delivery.',
         ['PHP', 'MySQL', 'HTML/CSS']
     ],
     [
         'SmartSentiment',
         'AI & Data',
         'Sentiment analysis dashboard concept for visualizing opinions and emotions.',
         ['NLP', 'Power BI']
     ],
     [
         'AI-Based Student Performance Analysis',
         'AI & Data',
         'Internship mini project analyzing attendance, marks and academic performance.',
         ['Python', 'MySQL', 'Power BI']
     ],
     [
         'Traffic Violation & Pedestrian Detection',
         'AI & Data',
         'Computer vision prototype using SSD MobileNet and a desktop interface.',
         ['OpenCV', 'Python', 'PyQt5']
     ],
     [
         'Traffic Congestion Prediction',
         'AI & Data',
         'Project exploring traffic prediction using historical data.',
         ['Machine Learning', 'Historical Data']
     ],
     [
         'Multiple Disease Prediction',
         'AI & Data',
         'Machine learning web application project exploring disease prediction.',
         ['Python', 'Machine Learning']
     ],
     [
         'Mobile Comparison Website',
         'Web',
         'Smartphone specification comparison website project.',
         ['PHP', 'MySQL', 'Bootstrap']
     ],
     [
         'HabitHub',
         'Web',
         'Habit tracking application project; previously reported as ongoing.',
         ['Web Development']
     ],
     [
         'Portfolio',
         'Web',
         'Personal developer portfolio with responsive layouts and interactive effects.',
         ['HTML', 'CSS', 'JavaScript']
     ]
 ];

 // Helper Functions
 const $ = s => document.querySelector(s);

 const reduced = matchMedia(
     '(prefers-reduced-motion: reduce)'
 ).matches;

 // Display Technical Skills
 $('#skillgrid').innerHTML = skills.map(
     ([title, ...items]) => `
         <article class="tile tilt">
             <h3>${title}</h3>
             <div class="tags">
                 ${items.map(x => `
                     <span class="tag">${x}</span>
                 `).join('')}
             </div>
         </article>
     `
 ).join('');

 // 3D Card Animation
 function tilt() {
     if (reduced || !matchMedia('(pointer:fine)').matches) {
         return;
     }

     document.querySelectorAll('.tilt').forEach(el => {

         el.onpointermove = e => {
             const r = el.getBoundingClientRect();

             el.style.transform = `
                 perspective(900px)
                 rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 9}deg)
                 rotateY(${((e.clientX - r.left) / r.width - 0.5) * 9}deg)
             `;
         };

         el.onpointerleave = () => {
             el.style.transform = '';
         };
     });
 }

 // Display Projects
 function render(filter = 'All') {

     $('#projectgrid').innerHTML = projects.map(
         ([name, type, desc, tags], i) =>

         filter === 'All' || filter === type

         ? `
             <article class="tile tilt">
                 <div class="projectnum">
                     ${String(i + 1).padStart(2, '0')}
                 </div>

                 <small>${type}</small>

                 <h3>${name}</h3>

                 <p>${desc}</p>

                 <div class="tags">
                     ${tags.map(t => `
                         <span class="tag">${t}</span>
                     `).join('')}
                 </div>
             </article>
         `

         : ''

     ).join('');

     tilt();
 }

 render();

 // Project Filter Buttons
 document.querySelectorAll('[data-filter]').forEach(b => {

     b.setAttribute(
         'aria-pressed',
         b.dataset.filter === 'All'
     );

     b.onclick = () => {

         document.querySelectorAll('[data-filter]').forEach(x => {

             x.classList.toggle('outline', x !== b);

             x.setAttribute('aria-pressed', x === b);

         });

         render(b.dataset.filter);
     };
 });

 // Mobile Navigation
 $('#menu').onclick = () => {

     $('#menu').setAttribute(
         'aria-expanded',
         $('#links').classList.toggle('open')
     );

 };

 document.querySelectorAll('#links a').forEach(a => {

     a.onclick = () => {

         $('#links').classList.remove('open');

         $('#menu').setAttribute(
             'aria-expanded',
             'false'
         );

     };
 });

 // Contact and Social Media Links
 for (const [key, val] of Object.entries(contact)) {

     if (!val) continue;

     const a = document.createElement('a');

     a.className = 'btn outline';

     a.textContent =
         key === 'email'
             ? 'Email me'
             : key === 'github'
                 ? 'GitHub'
                 : 'LinkedIn';

     a.href = key === 'email'
         ? 'mailto:' + val
         : val;

     $('#socials').append(a);

     $('#contactnote').hidden = true;
 }

 // Automatically Update Copyright Year
 $('#year').textContent = new Date().getFullYear();

 // Resume Download
 $('#resume').addEventListener('click', async e => {

     if (location.protocol === 'file:') return;

     e.preventDefault();

     try {

         const r = await fetch('resume.pdf', {
             method: 'HEAD'
         });

         if (!r.ok) throw Error();

         const a = document.createElement('a');

         a.href = 'resume.pdf';

         a.download = 'Balaji-N-Resume.pdf';

         a.click();

     } catch {

         alert('Resume has not been uploaded yet.');

     }
 });

 // Animations
 if (!reduced) {

     // Typing Animation
     const words = [
         'Software Developer',
         'MCA Developer',
         'Data Analytics Enthusiast'
     ];

     let w = 0;
     let n = words[0].length;
     let back = true;

     function type() {

         const s = words[w];

         n += back ? -1 : 1;

         $('#typing').textContent =
             s.slice(0, n) || '\u00a0';

         let delay = back ? 45 : 85;

         if (n === 0) {

             back = false;

             w = (w + 1) % words.length;

             delay = 250;

         } else if (n === s.length && !back) {

             back = true;

             delay = 1800;

         }

         setTimeout(type, delay);
     }

     setTimeout(type, 1800);

     // Scroll Reveal Animation
     const observer = new IntersectionObserver(
         entries => entries.forEach(e => {

             if (e.isIntersecting) {

                 e.target.classList.add('reveal');

                 observer.unobserve(e.target);

             }
         }),
         {
             threshold: 0.12
         }
     );

     document.querySelectorAll(
         'section:not(.hero)'
     ).forEach(s => observer.observe(s));

     // Animated Particle Background
     const c = $('#particles');

     const ctx = c.getContext('2d');

     let dots = [];

     function resize() {

         c.width = innerWidth;

         c.height = innerHeight;

         dots = Array.from(
             { length: 65 },
             () => ({
                 x: Math.random() * c.width,
                 y: Math.random() * c.height,
                 v: Math.random() * 0.35 + 0.1,
                 r: Math.random() * 1.5 + 0.5
             })
         );
     }

     resize();

     addEventListener('resize', resize);

     function frame() {

         ctx.clearRect(0, 0, c.width, c.height);

         ctx.fillStyle = '#a2aaff70';

         for (const d of dots) {

             d.y -= d.v;

             if (d.y < 0) {
                 d.y = c.height;
             }

             ctx.beginPath();

             ctx.arc(
                 d.x,
                 d.y,
                 d.r,
                 0,
                 Math.PI * 2
             );

             ctx.fill();
         }

         requestAnimationFrame(frame);
     }

     frame();
 }
