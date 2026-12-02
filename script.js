const careerData = {
  technology: {title:"Software Developer",icon:"⌘",description:"Software developers build websites, mobile apps and computer programs that solve real-world problems.",next:"Start with HTML, CSS and JavaScript. Build a small website and gradually learn programming fundamentals."},
  healthcare: {title:"Healthcare Professional",icon:"✚",description:"Healthcare careers focus on understanding the human body, supporting patients and improving people's health.",next:"Explore biology-based courses and learn about options such as nursing, physiotherapy, pharmacy and medicine."},
  business: {title:"Business & Management",icon:"↗",description:"Business professionals plan projects, understand markets, manage resources and help organisations grow.",next:"Learn basic accounting, communication and business concepts. Try a small project or entrepreneurship activity."},
  design: {title:"UI/UX Designer",icon:"✳",description:"UI/UX designers create useful and attractive digital experiences by combining creativity with an understanding of users.",next:"Learn the basics of design principles and try creating a simple app screen in a design tool."},
  agriculture: {title:"Agriculture Specialist",icon:"❋",description:"Agriculture specialists work with crops, soil, food production and sustainable methods to support farming and the environment.",next:"Explore agriculture and environmental science courses, and learn about modern farming technologies."},
  engineering: {title:"Mechanical Engineer",icon:"⚙",description:"Mechanical engineers design, build and improve machines, tools and mechanical systems.",next:"Strengthen mathematics and physics, and explore basic design, robotics or workshop projects."}
};

document.getElementById("careerForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const answers = {
    interest: document.getElementById("interest").value,
    strength: document.getElementById("strength").value,
    subject: document.getElementById("subject").value,
    work: document.getElementById("work").value,
    priority: document.getElementById("priority").value
  };
  if (Object.values(answers).some(value => !value)) return;

  const scores = {technology:0, healthcare:0, business:0, design:0, agriculture:0, engineering:0};
  const reasons = {
    technology:[], healthcare:[], business:[], design:[], agriculture:[], engineering:[]
  };

  // Knowledge base + IF-THEN rule base. Each matching fact adds one point.
  const add = (career, points, reason) => { scores[career] += points; reasons[career].push(reason); };
  if (answers.interest === "technology") add("technology",3,"You enjoy technology and computers.");
  if (answers.subject === "math") add("technology",2,"You prefer mathematics.");
  if (answers.strength === "logical") add("technology",2,"Logical problem-solving is a strength.");
  if (answers.work === "desk") add("technology",1,"You prefer computer-based work.");
  if (answers.priority === "innovation") add("technology",1,"Innovation and learning motivate you.");

  if (answers.interest === "science") add("healthcare",3,"You are interested in science and helping people.");
  if (answers.subject === "biology") add("healthcare",2,"You prefer biology.");
  if (answers.strength === "analytical") add("healthcare",1,"You enjoy analysis and research.");
  if (answers.work === "people") add("healthcare",1,"You prefer working with people.");
  if (answers.priority === "impact") add("healthcare",1,"Making a positive impact matters to you.");

  if (answers.interest === "business") add("business",3,"You are interested in business and leadership.");
  if (answers.subject === "commerce") add("business",2,"You prefer commerce or economics.");
  if (answers.strength === "communication") add("business",1,"Communication and teamwork are strengths.");
  if (answers.priority === "growth") add("business",2,"Business growth and independence motivate you.");

  if (answers.interest === "creative") add("design",3,"You enjoy art, design and creativity.");
  if (answers.strength === "creative") add("design",2,"Creative thinking is a strength.");
  if (answers.subject === "arts") add("design",2,"You prefer arts or design.");
  if (answers.work === "studio") add("design",1,"You prefer studio or creative work.");
  if (answers.priority === "expression") add("design",1,"Creative expression matters to you.");

  if (answers.interest === "nature") add("agriculture",3,"You are interested in nature and the environment.");
  if (answers.subject === "environment") add("agriculture",2,"You prefer agriculture or geography.");
  if (answers.work === "field") add("agriculture",1,"You enjoy outdoor or field work.");
  if (answers.priority === "impact") add("agriculture",1,"You want your work to benefit society.");

  if (answers.interest === "mechanical") add("engineering",3,"You enjoy machines and fixing things.");
  if (answers.strength === "practical") add("engineering",2,"You have practical, hands-on strengths.");
  if (answers.subject === "technical") add("engineering",2,"You prefer technical or vocational subjects.");
  if (answers.work === "workshop") add("engineering",1,"You prefer practical workshop work.");
  if (answers.priority === "stability") add("engineering",1,"You value practical skills and stability.");

  const winner = Object.keys(scores).reduce((best, key) => scores[key] > scores[best] ? key : best);
  const result = careerData[winner];
  document.getElementById("placeholder").classList.add("hidden");
  document.getElementById("resultContent").classList.remove("hidden");
  document.getElementById("resultIcon").textContent = result.icon;
  document.getElementById("careerTitle").textContent = result.title;
  document.getElementById("careerDescription").textContent = result.description;
  const matchedReasons = reasons[winner];
  document.getElementById("careerReason").textContent = matchedReasons.length
    ? matchedReasons.slice(0,3).join(" ") : "Your answers show a possible fit with this career area.";
  document.getElementById("careerNext").textContent = result.next;
  document.getElementById("resultPanel").scrollIntoView({behavior:"smooth",block:"center"});
});

document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("careerForm").reset();
  document.getElementById("resultContent").classList.add("hidden");
  document.getElementById("placeholder").classList.remove("hidden");
});
