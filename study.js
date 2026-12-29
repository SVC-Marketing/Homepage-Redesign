(() => {
  const root = document.querySelector('.svc-study');
  if (!root) return;
  const form = root.querySelector('form');
  const field = form.querySelector('input');
  const panel = root.querySelector('#study-results');
  const cards = root.querySelector('.study-cards');
  const all = root.querySelector('.study-all');
  // Refresh this degree and certificate snapshot when SVC changes its listings.
  const programs = [
    "Advanced Manufacturing and Design, AAS",
    "Advanced Manufacturing and Design, BAS",
    "Associate of Arts, Direct Transfer Agreement, AA-DTA",
    "Associate of Arts, General Studies, AA",
    "Automotive Electrical Specialist Micro-Certificate",
    "Automotive Engine Machinist Micro-Certificate",
    "Automotive Engine Performance Specialist Certificate",
    "Automotive Parts and Service Specialist Certificate",
    "Automotive Technology, AAS",
    "Automotive Transmission Specialist Micro-Certificate",
    "Automotive Undercar Specialist Micro-Certificate",
    "Biology, Associate in Biology, Direct Transfer Agreement DTA/MRP",
    "Business Management, AAS",
    "Business, Associate in Business, Direct Transfer Agreement DTA/MRP",
    "Composites Repair Technician Micro-Certificate",
    "Computer Science, Associate in Computer Science, Direct Transfer Agreement DTA/MRP",
    "Computer Science, BS",
    "Craft Brewing Certificate",
    "Culinary Arts, AAS",
    "Culinary Arts, Baking & Pastry, AAS",
    "Culinary Arts, Basic Bakery Competence Micro-Certificate",
    "Culinary Arts, Professional Cooking Certificate",
    "Data Management and Analytics, AAS",
    "Dental Therapy, AAS",
    "Diesel Power Technology, AAS",
    "Digital Media Marketing Certificate",
    "EMT: Basic Emergency Medical Technician Micro-Certificate",
    "EMT: Enhanced Emergency Medical Technician Micro-Certificate",
    "Early Childhood Education, BAS",
    "Education Paraprofessional, A.Ed.",
    "Education, Early Childhood Education, A.Ed.",
    "Education, Early Childhood Education, AAS",
    "Education, State Early Childhood Education Certificate",
    "Education, State Initial Early Childhood Education Micro-Certificate",
    "Education, State Short Early Childhood Education, Administration Certificate",
    "Education, State Short Early Childhood Education, Family Child Care Certificate",
    "Education, State Short Early Childhood Education, General Certificate",
    "Education, State Short Early Childhood Education, Infant/Toddler Care Certificate",
    "Education, State Short Early Childhood Education, School Age Care Certificate",
    "Engineering, Associate in Science, Transfer Track #2 (Engineering), AS-T/MRP",
    "Entrepreneurship Certificate",
    "Entrepreneurship I Micro-Certificate",
    "Environmental Conservation Advanced Wetland Delineation Micro-Certificate",
    "Environmental Conservation Basic Wetland Delineation Micro-Certificate",
    "Environmental Conservation Studies Certificate",
    "Environmental Conservation, AAS-T",
    "Environmental Conservation, BAS",
    "Family Life Certificate",
    "Fire Protection Technology, AAS",
    "Geographic Information Systems Certificate",
    "Graphic Arts Certificate",
    "HS+ Adult High School Diploma",
    "Human Services (Generalist, AAS)",
    "Human Services (Substance Use Disorder (SUD) Counseling, AAS)",
    "Human Services, Substance Use Disorder Counseling Certificate",
    "INVEST Fast Track Employability Certificate",
    "INVEST Two Year Employability Certificate",
    "Management, BAS",
    "Management, Healthcare Management, BAS",
    "Manufacturing Automated Systems Technology Micro-Certificate",
    "Manufacturing Computer Numeric Control (CNC) Operator Micro-Certificate",
    "Manufacturing Technology Certificate",
    "Marine Electrical Technician Certificate",
    "Marine Maintenance Technology, Marine Technician, AAS",
    "Marine Mechanical Technician Certificate",
    "Medical Assistant Certificate",
    "Medical Assistant, AAS",
    "Medical Billing and Coding Certificate",
    "Medical Billing and Coding, AAS",
    "Multi-Occupational Trades, AAS",
    "Multimedia, Web Designer, AAS",
    "Multimedia, Web Developer, AAS-T",
    "Music, Associate in Music, Direct Transfer Agreement, DTA/MRP",
    "Nursing Assistant Education Certificate",
    "Nursing, Associate in Nursing, DTA/MRP",
    "Nursing, Associate in Pre-Nursing, DTA/MRP",
    "Nursing, BS (RN to BSN)",
    "Nursing, Registered Nursing, AAS",
    "Park Ranger Law Enforcement Academy PRLEA Certificate",
    "Park Ranger Law Enforcement Academy PRLEA/EMR Certificate",
    "Park Ranger Law Enforcement Academy PRLEA/FIRE Certificate",
    "Pharmacy Technician Certificate",
    "Science, Associate in Science, Transfer Track #1 (Biology, Chemistry, Earth Science, Environmental Science, Geology), AS-T",
    "Science, Associate in Science, Transfer Track #2 (Engineering, Physics), AS-T",
    "Technical Drawing Micro-Certificate",
    "Traditional Adult High School Diploma",
    "Visual Arts, Associate in Visual Arts, AVA",
    "Web Design Certificate",
    "Welding Technology Certificate",
    "Welding Technology, AAS",
    "Welding Technology, Aluminum Welding Specialty Certificate",
    "Welding Technology, Flux-Cored Arc Welding Specialty Certificate",
    "Welding Technology, Shielded Metal Arc Welding Specialty Certificate"
];
  function show(query) {
    const terms = query.toLowerCase().split(/\s+/);
    const matches = programs.filter(name => terms.every(term => name.toLowerCase().includes(term)));
    const list = panel.querySelector('ul');
    list.replaceChildren();
    for (const name of matches) {
      const link = document.createElement('a');
      link.href = all.href + '#:~:text=' + encodeURIComponent(name).replaceAll('-', '%2D');
      link.textContent = name;
      const li = document.createElement('li');
      li.append(link);
      list.append(li);
    }
    cards.hidden = true;
    panel.hidden = false;
    const title = panel.querySelector('h3');
    title.textContent = query ? matches.length + ' results for “' + query + '”' : 'Degrees and certificates A–Z';
    title.focus();
  }
  form.hidden = false;
  form.addEventListener('submit', e => { e.preventDefault(); show(field.value.trim()); });
  all.addEventListener('click', e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); field.value = ''; show(''); } });
  panel.querySelector('button').addEventListener('click', () => {
    panel.hidden = true;
    cards.hidden = false;
    field.value = '';
    field.focus();
  });
})();
