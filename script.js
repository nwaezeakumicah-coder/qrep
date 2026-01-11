let studentName = "";
let index = 0;
let userAnswers = [];
let leaderboardScores = JSON.parse(localStorage.getItem("leaderboard")) || [];
let timer;
const totalTime = 50 * 60; // 50 minutes
let timeLeft = totalTime;

// ------------------ QUIZ DATA ------------------
const quizData = [
{q:"1. In humans, which hormone triggers ovulation?", o:["Estrogen","Progesterone","Luteinizing Hormone","FSH"], a:2},
{q:"2. Spermatogenesis occurs in the:", o:["Epididymis","Vas deferens","Seminal vesicles","Testes"], a:3},
{q:"3. The placenta is primarily responsible for:", o:["Hormone production","Nutrient exchange","Fetal waste removal","All of these"], a:3},
{q:"4. Which part of the brain controls balance and coordination?", o:["Medulla oblongata","Cerebrum","Cerebellum","Hypothalamus"], a:2},
{q:"5. The basic functional unit of the nervous system is the:", o:["Axon","Neuron","Synapse","Nerve"], a:1},
{q:"6. Hormones are secreted directly into the:", o:["Organ","Bloodstream","Lymph","Duct"], a:1},
{q:"7. Which gland secretes insulin?", o:["Pituitary","Pancreas","Thyroid","Adrenal"], a:1},
{q:"8. The retina is part of the:", o:["Ear","Nose","Eye","Brain"], a:2},
{q:"9. Which vitamin is essential for normal vision?", o:["Vitamin A","Vitamin C","Vitamin D","Vitamin K"], a:0},
{q:"10. The reflex arc does NOT include the:", o:["Sensory neuron","Motor neuron","Interneuron","Brain"], a:3},
{q:"11. Aerobic respiration ends in the production of:", o:["Lactic acid","Alcohol","Water & CO₂","ATP only"], a:2},
{q:"12. In humans, the main respiratory organ is the:", o:["Skin","Liver","Lung","Heart"], a:2},
{q:"13. Which muscle separates the thorax from the abdomen?", o:["Intercostal","Diaphragm","Biceps","Triceps"], a:1},
{q:"14. The gas exchange surface in the lungs is the:", o:["Bronchi","Alveoli","Trachea","Pleura"], a:1},
{q:"15. During exercise, which gas increases most in exhaled air?", o:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], a:2},
{q:"16. Xylem is responsible for transport of:", o:["Food","Water and minerals","Hormones","Proteins"], a:1},
{q:"17. The force that pulls water up through the xylem is:", o:["Root pressure","Capillarity","Transpiration pull","Osmosis"], a:2},
{q:"18. The phloem transports:", o:["Water","Minerals","Sugars","Proteins"], a:2},
{q:"19. Transpiration mainly occurs through the:", o:["Cuticle","Stomata","Lenticels","Roots"], a:1},
{q:"20. Which blood vessel carries oxygenated blood from heart to body?", o:["Pulmonary artery","Vena cava","Aorta","Pulmonary vein"], a:2},
{q:"21. The functional unit of the kidney is the:", o:["Neuron","Nephron","Alveolus","Villus"], a:1},
{q:"22. ADH hormone mainly affects:", o:["Respiration","Urine concentration","Heart rate","Muscle contraction"], a:1},
{q:"23. Urea is produced in the:", o:["Lungs","Liver","Kidneys","Pancreas"], a:1},
{q:"24. Which blood cells aid in clotting?", o:["RBC","WBC","Platelets","Plasma"], a:2},
{q:"25. Haemoglobin is found in:", o:["Plasma","Platelets","WBC","RBC"], a:3},
{q:"26. Which hormone regulates metabolic rate?", o:["Insulin","Adrenaline","Thyroxine","Estrogen"], a:2},
{q:"27. The optic nerve transmits impulses to the:", o:["Cerebrum","Cerebellum","Medulla","Spinal cord"], a:0},
{q:"28. The human heart has how many chambers?", o:["2","3","4","5"], a:2},
{q:"29. Which organ stores bile?", o:["Pancreas","Gall bladder","Liver","Stomach"], a:1},
{q:"30. The functional site of gas exchange in plants is the:", o:["Epidermis","Stomata","Veins","Roots"], a:1},
{q:"31. Which endocrine gland is called the master gland?", o:["Thyroid","Pituitary","Adrenal","Pancreas"], a:1},
{q:"32. In nerve cells, impulses travel fastest along:", o:["Myelinated fibers","Unmyelinated fibers","Dendrites","Synapses"], a:0},
{q:"33. The cerebrum is responsible for:", o:["Balance","Thinking and memory","Heartbeat","Breathing"], a:1},
{q:"34. Insufficient insulin results in:", o:["Anemia","Diabetes mellitus","Goitre","Hypertension"], a:1},
{q:"35. Which chamber of the heart receives deoxygenated blood?", o:["Left atrium","Right atrium","Left ventricle","Aorta"], a:1},
{q:"36. Which blood vessel supplies the heart muscle?", o:["Coronary artery","Pulmonary vein","Jugular vein","Aorta"], a:0},
{q:"37. The trachea is supported by:", o:["Cartilage rings","Smooth muscle","Bone","Ligaments"], a:0},
{q:"38. Which organ produces bile?", o:["Pancreas","Liver","Stomach","Gall bladder"], a:1},
{q:"39. The human respiratory center is located in the:", o:["Medulla oblongata","Hypothalamus","Cerebrum","Cerebellum"], a:0},
{q:"40. Oogenesis occurs in the:", o:["Ovary","Uterus","Fallopian tube","Cervix"], a:0},
{q:"41. The hormone secreted during stress is:", o:["Thyroxine","Cortisol","Insulin","Estrogen"], a:1},
{q:"42. Follicle stimulating hormone (FSH) stimulates:", o:["Growth","Spermatogenesis & oogenesis","Digestion","Respiration"], a:1},
{q:"43. Seminal fluid is produced by the:", o:["Prostate gland","Thyroid","Pancreas","Liver"], a:0},
{q:"44. Which part of the neuron receives impulses?", o:["Axon","Dendrites","Myelin sheath","Cell body"], a:1},
{q:"45. The blind spot in the eye lacks:", o:["Retina","Fovea","Rods & cones","Optic nerve"], a:2},
{q:"46. Control of body temperature is by the:", o:["Pituitary","Hypothalamus","Heart","Kidney"], a:1},
{q:"47. Which structure in kidney reabsorbs water?", o:["Glomerulus","Loop of Henle","Ureter","Renal artery"], a:1},
{q:"48. Which gas binds to haemoglobin more strongly than oxygen?", o:["CO₂","Nitrogen","Carbon monoxide","Hydrogen"], a:2},
{q:"49. Red blood cells are formed in the:", o:["Liver","Bone marrow","Kidney","Spleen"], a:1},
{q:"50. Which plant hormone promotes cell elongation?", o:["Auxin","Cytokinin","Gibberellin","Abscisic acid"], a:0},
{q:"51. The plant organ responsible for photosynthesis is:", o:["Stem","Leaf","Root","Flower"], a:1},
{q:"52. Phagocytosis is performed by:", o:["RBC","Platelets","Macrophages","Neurons"], a:2},
{q:"53. The sinoatrial (SA) node is the:", o:["Pulse center","Pacemaker of the heart","Valve","Valve regulator"], a:1},
{q:"54. Which vitamin is required for calcium absorption?", o:["Vitamin A","Vitamin B12","Vitamin D","Vitamin K"], a:2},
{q:"55. Which structure prevents backflow of blood?", o:["Arteries","Valves","Veins","Capillaries"], a:1},
{q:"56. The process of forming urine begins at the:", o:["Bowman's capsule","Loop of Henle","Collecting duct","Ureter"], a:0},
{q:"57. Which gas is a waste product of respiration?", o:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], a:2},
{q:"58. Which tissue connects muscle to bone?", o:["Ligament","Cartilage","Tendon","Epithelial"], a:2},
{q:"59. Which organism exhibits external fertilization?", o:["Humans","Birds","Frogs","Mammals"], a:2},
{q:"60. The skeletal system functions in:", o:["Support and movement","Respiration","Digestion","Circulation"], a:0},
{q:"61. Which plant tissue stores food?", o:["Xylem","Phloem","Parenchyma","Epidermis"], a:2},
{q:"62. The hormone that increases blood glucose is:", o:["Insulin","Glucagon","Estrogen","Thyroxine"], a:1},
{q:"63. Which animals have three-chambered hearts?", o:["Mammals","Birds","Amphibians","Fish"], a:2},
{q:"64. Bacteria that fix nitrogen live in:", o:["Leaf cells","Root nodules of legumes","Stomata","Fruit"], a:1},
{q:"65. The source of most atmospheric oxygen is:", o:["Animals","Bacteria","Plants","Fungi"], a:2},
{q:"66. The filtration unit of kidneys removes:", o:["Glucose","Salts","Urea & waste","Amino acids"], a:2},
{q:"67. The blind spot lacks:", o:["Optic disc","Retina","Cones","Rods"], a:0},
{q:"68. Which structure helps in balance?", o:["Cochlea","Vestibular apparatus","Tympanum","Eustachian tube"], a:1},
{q:"69. In blood, CO₂ is mainly transported as:", o:["Dissolved gas","Carbaminohaemoglobin","Bicarbonate ions","Oxygen"], a:2},
{q:"70. Which enzyme begins digestion of starch?", o:["Lipase","Amylase","Protease","Pepsin"], a:1},
{q:"71. The underarm sweat excretes:", o:["Urea","Water & salts","CO₂","Vitamins"], a:1},
{q:"72. Which cell type produces antibodies?", o:["RBC","Platelets","B lymphocytes","Neutrophils"], a:2},
{q:"73. Protists exhibit respiration through:", o:["Gills","Lungs","Cell membrane","Trachea"], a:2},
{q:"74. The middle ear contains the:", o:["Hammer, Anvil, Stirrup","Cochlea","Semicircular canals","Tympanic membrane only"], a:0},
{q:"75. Which hormone prepares uterus for pregnancy?", o:["Estrogen","Progesterone","Testosterone","Insulin"], a:1},
{q:"76. The charge of the inside of a neuron during rest is:", o:["Positive","Neutral","Negative","Variable"], a:2},
{q:"77. Which plant process releases water vapor?", o:["Transpiration","Respiration","Absorption","Photosynthesis"], a:0},
{q:"78. The speed of nerve impulse is highest in:", o:["Thick axons","Thin axons","No myelin","Dendrites"], a:0},
{q:"79. The structure controlling heartbeat is the:", o:["SA node","AV node","Purkinje fibers","Bundle of His"], a:0},
{q:"80. The organ that stores bile is the:", o:["Liver","Pancreas","Gall bladder","Stomach"], a:2},
{q:"81. The primary plant growth hormone is:", o:["Auxin","Gibberellin","Abscisic acid","Ethylene"], a:0},
{q:"82. Which gas is needed for aerobic respiration?", o:["CO₂","Oxygen","Nitrogen","Methane"], a:1},
{q:"83. The kidney tubule that receives filtrate is:", o:["Bowman’s capsule","Collecting duct","Loop of Henle","Ureter"], a:0},
{q:"84. A neuron communicates across a synapse via:", o:["Hormones","Neurotransmitters","Ions","Electric current"], a:1},
{q:"85. Which artery carries deoxygenated blood?", o:["Pulmonary artery","Aorta","Carotid artery","Femoral artery"], a:0},
{q:"86. The blood‑brain barrier protects:", o:["Bones","Neurons","Brain tissue from toxins","Skin"], a:2},
{q:"87. Which vitamin helps clot blood?", o:["D","C","K","E"], a:2},
{q:"88. Plants store excess glucose as:", o:["Sucrose","Cellulose","Starch","Glycogen"], a:2},
{q:"89. The dark reaction of photosynthesis occurs in:", o:["Stroma","Thylakoid","Cuticle","Xylem"], a:0},
{q:"90. The smallest blood vessels are:", o:["Veins","Arteries","Capillaries","Venules"], a:2},
{q:"91. Antidiuretic hormone is released from the:", o:["Thyroid","Pituitary","Pancreas","Adrenal"], a:1},
{q:"92. Which cell digests pathogens?", o:["RBC","Neutrophils","Platelets","Basophils"], a:1},
{q:"93. The functional respiratory surface in fish is:", o:["Lungs","Gills","Skin","Trachea"], a:1},
{q:"94. The production of ATP in mitochondria is via:", o:["Glycolysis","Electron transport chain","Fermentation","Photosynthesis"], a:1},
{q:"95. Which part of nephron concentrates urine?", o:["Proximal tubule","Loop of Henle","Distal tubule","Glomerulus"], a:1},
{q:"96. In plants, water moves up by:", o:["Capillarity","Transpiration pull","Root pressure","All"], a:3},
{q:"97. A reflex action is:", o:["Voluntary","Involuntary","Slow","Learned"], a:1},
{q:"98. The exchange of gases in leaves happens through:", o:["Lenticels","Stomata","Roots","Stem"], a:1},
{q:"99. The living part of xylem is:", o:["Tracheids","Vessels","Xylem parenchyma","Cortex"], a:2},
{q:"100. Which hormone is responsible for milk let‑down?", o:["Oxytocin","Prolactin","TSH","FSH"], a:0}
];
function startTimer() {
    let timerDisplay = document.getElementById("timer");
    if (!timerDisplay) {
        timerDisplay = document.createElement("div");
        timerDisplay.id = "timer";
        timerDisplay.style.textAlign = "center";
        timerDisplay.style.fontSize = "18px";
        timerDisplay.style.margin = "10px 0";
        document.querySelector(".container").insertBefore(timerDisplay, document.getElementById("quizSection"));
    }

    updateTimerDisplay();

    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert("⏰ Time is up! Auto-submitting quiz.");
            finishQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timerEl = document.getElementById("timer");
    if(timerEl) timerEl.innerHTML = `Time Left: ${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

// ------------------ LOGIN ------------------
function startQuiz(){
    const nameInput = document.getElementById("studentName").value.trim();
    if(!nameInput){
        alert("Please enter your real name");
        return;
    }

    studentName = nameInput;
    document.getElementById("login").style.display = "none";
    document.getElementById("quizSection").style.display = "block";

    timeLeft = totalTime;
    startTimer();
    loadQuestion();
}

// ------------------ LOAD QUESTION ------------------
function loadQuestion(){
    if(index >= quizData.length){
        finishQuiz();
        return;
    }
    const q = quizData[index];
    document.getElementById("quiz").innerHTML = `
        <div class="question">
            Question ${index+1}/${quizData.length}<br><br>${q.q}
        </div>
        <div class="options">
            ${q.o.map((opt,i)=>`
                <label>
                    <input type="radio" name="option" value="${i}">
                    ${opt}
                </label>
            `).join("")}
        </div>
    `;
}

// ------------------ SAVE ANSWER ------------------
function saveAnswer(){
    const selected = document.querySelector('input[name="option"]:checked');
    userAnswers[index] = selected ? parseInt(selected.value) : null;
}

// ------------------ NEXT / SUBMIT ------------------
function nextQuestion(){
    if(!document.querySelector('input[name="option"]:checked')){
        alert("⚠️ Please select an option before proceeding!");
        return;
    }
    saveAnswer();
    index++;
    if(index < quizData.length){
        loadQuestion();
    } else finishQuiz();
}

function submitQuiz(){
    saveAnswer();
    finishQuiz();
}

// ------------------ FINISH QUIZ ------------------
function finishQuiz(){
    clearInterval(timer);
    let score = 0;

    quizData.forEach((q,i)=>{
        if(userAnswers[i] === q.a){
            score += (i === quizData.length-1) ? 10 : 1;
        }
    });

    const totalPossible = (quizData.length-1) + 10;
    const grade = Math.round(score * 400 / totalPossible);

    document.getElementById("quiz").innerHTML = "";
    document.getElementById("score").innerHTML = `🎉 ${studentName}, your score is <b>${score}/${totalPossible}</b> | Grade: <b>${grade}/400</b>`;

    // Add to leaderboard
    leaderboardScores.push({name: studentName, grade});
    leaderboardScores.sort((a,b)=>b.grade - a.grade);
    localStorage.setItem("leaderboard", JSON.stringify(leaderboardScores));

    renderLeaderboard();

    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("submitBtn").style.display = "none";

    index = 0;
    userAnswers = [];
}

// ------------------ RENDER LEADERBOARD ------------------
function renderLeaderboard(){
    const lb = document.getElementById("leaderboard");
    lb.innerHTML = "";
    if(leaderboardScores.length === 0){
        lb.innerHTML = "<li>No participants yet</li>";
    } else {
        leaderboardScores.forEach(item=>{
            lb.innerHTML += `<li><b>${item.name}</b> — ${item.grade}/400</li>`;
        });
    }
}

// Render leaderboard on page load
renderLeaderboard();

// ------------------ EVENT LISTENERS ------------------
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("submitBtn").addEventListener("click", submitQuiz);

// ------------------ ANTI-CHEAT ------------------
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());

let hasLeftTab = 0;
window.addEventListener('blur', () => {
    hasLeftTab++;
    if(hasLeftTab <= 3) alert("⚠️ Don't switch tabs! Focus is required.");
});
