"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var element = document.querySelector('.profile');
  element.classList.add('animate');
}); // remove all child elements from a parent element in the DOM

function deleteChildElements(parent) {
  while (parent.firstChild) {
    parent.removeChild(parent.firstChild);
  }
}

var projectInfo = [//✔ Prevents hacking tricks
//✔ Protects user privacy
//✔ Considered best practice when using target="_blank"
//reverse tabnabbing
{
  title: "CyberBot – AI-Powered Cyber Risk & SOC Incident Analysis Platform",
  img: "CyberAI.png",
  description: "Developed CyberBot, a full-stack AI-powered cyber risk and SOC incident analysis platform using React.js, FastAPI, Python, and GPT-4o-mini with real-time streaming via Server-Sent Events (SSE). Implemented secure authentication using OAuth2, JWT-based sessions, password hashing, and TOTP-based multi-factor authentication (MFA). Built AI safety controls including prompt Engineering to restrict the AI to ethical cybersecurity topics while refusing malicious or illegal request, and PII detection to block sensitive data (SSNs, credit cards, passwords). Designed an automated incident analysis engine generating risk severity scores, OWASP Top 10/CWE mappings, CVSS-based assessments, and remediation recommendations stored in SQLite. Developed a SOC-style dashboard for incident tracking, analytics, and PDF export of cybersecurity reports. <br> <br> <a href='https://www.linkedin.com/posts/shahad-jaber-2ab4a6249_cybersecurity-ai-openai-activity-7449471482755440642-_Bv8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD15lCMB_tl29BpRH72l9Nro1raclqjWzjY' target='_blank' style='color: #e73872; text-decoration: underline; font-weight: bold;' rel='noopener noreferrer'>Part 1: Click here to view part 1 of the demo.</a><br> <a href='https://www.linkedin.com/posts/shahad-jaber-2ab4a6249_cybersecurity-grc-cyberrisk-ugcPost-7477641875370328064-4Qcf/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD15lCMB_tl29BpRH72l9Nro1raclqjWzjY' target='_blank' style='color: #e73872; text-decoration: underline; font-weight: bold;' rel='noopener noreferrer'>Part 2: Click here to view part 2 of the demo.</a>"
}, {
  title: "EY Technology & Cyber Risk Consulting Job Simulation - Forage",
  img: "EY.png",
  description: "In this simulation, I gained hands-on exposure to IT Audit and Technology Risk concepts by analyzing how organizations identify, evaluate, and manage IT-related risks through the use of IT General Controls (ITGCs). I explored key control areas such as access management and change management, and learned how these controls support the confidentiality, integrity, and availability of business systems and data. I analyzed an end-to-end change management process covering development, QA, user acceptance testing (UAT), approval through a change control board (CCB), and production deployment, while identifying where control risks such as unauthorized or improper changes could occur. I also examined how IT Audit functions support financial statement audits by ensuring the reliability of data processed through IT systems. Throughout the simulation, I applied professional skepticism to evaluate audit evidence, identify potential control gaps, and assess whether controls were operating effectively. I also developed probing questions to better understand IT processes, uncover risks, and evaluate control design and effectiveness, while strengthening my communication and stakeholder interviewing skills in a consulting context. This experience reinforced my understanding of IT controls, governance, and risk management principles, and provided practical insight into how Technology Risk professionals assess IT environments and support organizations in strengthening their cybersecurity and compliance posture. "
}, {
  title: "Ransomware Incident Response & Security Policy Simulation - Group Project",
  img: "Ransome.png",
  description: "Developed an organizational cybersecurity ransomware incident response and recovery policy addressing asset classification, exposure factors, ransom-response decisions, business continuity, and regulatory reporting requirements. Designed a double-extortion ransomware scenario targeting student information systems and academic records, assessing confidentiality, integrity, and availability impacts involving PII and education records. Developed cybersecurity response procedures for containment, evidence preservation, eradication, validated backup restoration, service prioritization, outage mitigation, post-incident lessons learned, and reporting compliance."
}, {
  title: "PwC Cyber Security Consulting Job Simulation - Forage",
  img: "PwC.png",
  description: "PwC US Cyber Security Consulting Job Simulation on Forage. In this simulation, I gained valuable insight into the type of work conducted by the Enterprise Risk and Control Solutions group. I worked on a cybersecurity risk assessment project, evaluating a client's processes (P2P Standard Operating Procedure (SOP) document) against Sarbanes-Oxley (SOX) requirements. I assessed whether controls were missing, identified associated risks with those gaps, and documented my findings using a Test of Design and Operating Effectiveness and provided advice and feedback. I also read the client's SDLC SOP and compared it against the NIST SDLC guide (industry framework that provides leading practices) to pinpoint the gaps that they have. I also created a one-slide summary to present my analysis, which helped strengthen my analytical and presentation skills in a real-world context. "
}, {
  title: "AWS Scoute Suite - IAM Security Assessment",
  img: "Scoutesuite.png",
  description: "In this hands-on AWS lab, I created and secured a new AWS account, set up multi-factor authentication (MFA) for both the root and IAM administrator users, and established best practices by creating a non-root IAM admin for daily use for increased security. I then created an IAM user with read-only permissions. I installed a Python virtual environment and set up Scout Suite, a security auditing tool that assess cloud environment security measures, to perform a posture scan of the AWS environment. This scan identified potential security misconfigurations and vulnerabilities like disabled password expiration policies, Wrote a report with evidence and mitigation steps. I then corrected 3 of the security misconfigurations such as implementing a password eXpiration policy, MFA, and the allowed amount of tries of entering the correct password to 3 times only to prevent brute force attacks."
}, {
  title: "TATA Cybersecurity Consulting Analyst Job Simulation - Forage",
  img: "TATA.png",
  description: "In the simulation I worked on a consulting-style Identity and Access Management (IAM) engagement for TechCorp Enterprises. In this simulation I evaluated TechCorp’s IAM readiness, designed a tailored IAM solutions, and developed a detailed IAM platform implementation plan to ensure secure and efficient access. This experience reinforced how essential IAM is to protecting digital assets and sensitive data, as well as how access governance, RBAC, and MFA are applied across industries to solve real security challenges. I also explored IAM trends for 2025 and reviewed real world case studies in healthcare and financial services to better understand IAM’s practical impact. The final deliverable was a comprehensive PowerPoint presentation outlining a detailed IAM implementation plan for TechCorp."
}, {
  title: "Healthcare Data Privacy & Re-Identification Risk Assessment – Database Security CTF, Inference attack",
  img: "med.png",
  description: "In this CTF, I investigated how combining separate datasets can expose sensitive medical information despite partial de-identification. I analyzed hospital records, voter registration data, insurance claims, and medical codes in a controlled academic environment. By cross-referencing information across these four sources, I linked medical records to identifiable individuals and used Current Procedural Terminology (CPT) codes to identify associated procedures. This exercise demonstrated how data that appears protected in isolation can reveal private information when combined with other available sources. Through this project, I strengthened my investigative reasoning, data analysis, and privacy risk assessment skills while examining weaknesses in de-identification controls. The experience reinforced my understanding of how evaluating data protection controls and sensitive information exposure supports cybersecurity consulting, governance, risk and compliance (GRC), and technology risk management."
}, {
  title: "Network Forensics & Incident Investigation",
  img: "WiresharkNewLab.png",
  description: "Conducted a hands-on cybersecurity network forensics investigation using Wireshark and TShark to analyze PCAP traffic and reconstruct attacker activity across IRC, DCC, DNS, HTTP, FTP, ICMP, and Ethernet traffic, identifying malicious infrastructure, communication channels, and transferred files. Performed network and file forensics including file recovery, authentication and cryptographic analysis, IP/domain attribution, and password cracking with John the Ripper. Built Python/PyShark automation for PCAP analysis."
}, {
  title: "Datacom cybersecurity job simulation Risk Assessment - Forage",
  img: "Datacom.png",
  description: "In this cybersecurity job simulation, I focussed on how Datacom's cybersecurity team helps protect it's clients, investigated a cyberattack and produced a comprehensive report documenting findings and outlining key recommendations to improve a client's cybersecurity posture usig OSINT, and conducted a comprehensive risk assessment. "
}, {
  title: "Tenable Nessus - Vulnerability Assessment",
  img: "TenableNessus.png",
  description: "In this lab, I opened my VM to run Kali Linux and opened Tenable Nessus and ran a valnerability scan on a specific IP range given. I then wrote a detailed report of the vulnerabilities found, how it was found with evidence, and mitigations steps to help increase security measures and prevent any exploitation."
}, {
  title: "Burp Suite",
  img: "BurpSuite.png",
  description: "For web application security testing. I used Burp Suite to perform brute-force attacks to crack login credentials and also practiced SQL injection, input manipulation, and Encoding/Decodin during a weekly web-based Capture the Flag (CTF) exercises."
}, {
  title: "Pool cleaning service",
  img: "poolapp.png",
  description: "This project makes payment methods easier between clients and providers, make it easier for clients to schedule appointments with providers by seeing their availability and what locations they cover, look at what the provider worked on and a time stamp of where they are, providers are able to check what tasks they have done and what is in progress still. Me and my team are doing this project using HTML, CSS, JS for frontend, Django is being used for the backend, and MySQL as a database. "
}, {
  title: "AIG Shields Up - Forage",
  img: "ShieldUp.png",
  description: "In the simulation I Completed a cybersecurity threat analysis simulation for the Cyber Defense Unit, staying updated on CISA publications, researched and understood reported vulnerabilities, showcasing analytical skills in cybersecurity, drafted a clear and concise email to guide teams on vulnerability remediation, and wrote a small script for ethical hacking, avoiding ransom payments by bruteforcing decryption keys."
}, {
  title: "Deloitte Job Simulation - Forage",
  img: "Del.png",
  description: "In this simulation, I analyzed web activity logs to detect suspicious user behavior, supported a client experiencing a cybersecurity breach, and answered scenario-based questions to identify potential threats. This experience helped me strengthen my analytical thinking and better understand how professionals respond to and investigate cyber incidents in a fast-paced consulting environment."
}, {
  title: "Email breach - Wireshark",
  img: "Wireshark.png",
  description: "In this investigative lab, I acted as a Blue Team analyst responding to an internal email breach at a simulated company. I conducted a full network and log analysis to trace the source of a suspicious mass email. I analyzed network traffic using Wireshark to identify the source IP address of a malicious email using packet sniffing of a .pcap file. I then used the IP address to match it to a host device using DHCP logs and confirmed the logged-in user via security logs by looking at the events and activites logged. This process revealed that the suspicious emails originated from host USER2, which was accessed by user John Doe at the time of the incident, identifying the rogue actor."
}, {
  title: "Commonwealth Bank Cybersecurity - Forage",
  img: "CommonWealthBank.png",
  description: "In the simulation I completed Completed a job simulation involving the role of a cybersecurity generalist, specializing in fraud detection and prevention team. Developed skills in building data visualization dashboards using Splunk to uncover patterns and insight aiding in fraud detection. Responded effectively to cybersecurity incidents, including notifying relevant teams, collecting information, containing and stopping attacks, and aiding in recovery efforts. Enhanced security awareness by designing infographics promoting best practices for secure password management, following Australian Cybersecurity Centre advice. Acquired practical experience in penetration testing, assessing the security of web applications, and wrote a penetration testing report."
}, {
  title: "Mastercard's Cybersecurity on Forage",
  img: "Forage.png",
  description: "In the simulation I completed a job simulation where I served as an analyst on Mastercard’s Security Awareness Team, helped identify and report security threats such as phishing, analyzed and identified which areas of the business needed more robust security training and implemented training courses and procedures for those teams."
}, {
  title: "Game world game",
  img: "ipadGame.png",
  description: "This project is done using Java using codenameone, this project has multiple player shaped objects that move in their intended headed directions within the defined boundaries and the main player can go to places to increase their waterintake or go to restroom to have their waterintake back to 0, and the main player can also attend or miss lecture which will have different results."
}, {
  title: "Emenu (Drink Menu Management System)",
  img: "Emenu.png",
  description: "Created a website using HTML, CSS, Django, bootstrap, and Spline.The core features include a view of detailed list of drinks with essential information such as images, names, ingredients, and prices, modify existing drinks to update their names, ingredients, and prices, and image, easily add new drinks to the menu or delete existing ones, quickly find specific drinks using a search feature."
}, {
  title: "Sea Monster Crowdfunding",
  img: "calculate.png",
  description: "This website is done using HTML, CSS, and JS. This website renders a data and displays which game has the most contributions, total raised from all the games Contributions, total number of games, what is the top funded game and what is second to it. This webpage also displays all the games into the website."
}, {
  title: "Pool service figma",
  img: "FigmaOne.png",
  description: "This was the Figma design for the pool cleaning service website with different design for both desktop and mobile designs and confirmed with client to make sure they liked the design and listned for any feedback."
}, {
  title: "login figma design",
  img: "FigmaTwo.png",
  description: "This Figma design was an idea for another website that I was working on with a team where I was brainstorming ideas on homepage and signup page. "
}, {
  title: "UML diagram",
  img: "UML.png",
  description: "This is a UML (unified modeling language) diagram for the Game world game project that is done in Java and codenameone. This UML uses a set of diagrams to model different aspects of a system, such as its architecture, components, relationships, and interactions."
}, {
  title: "Animal Welfare",
  img: "animalWelfare.png",
  description: "This website is to inform people about animal welfare's and to sign a petition. This website was done using HTML, CSS, and js."
}, {
  title: "Calendar",
  img: "calendar.png",
  description: "This website is a calendar which states what things I am doing on what day and time. This websute is a frontend project and was done using the React.js framework and CSS to style."
}];
var show = document.getElementById("projects-container");

function addGamesToPage(projects) {
  // loop over each item in the data
  for (var i = 0; i < projects.length; i++) {
    var project = projects[i]; // create a new div element, which will become the game card

    var createDiv = document.createElement('div'); // add the class game-card to the list

    createDiv.classList.add('project-card');
    createDiv.innerHTML = "<h3>Title: ".concat(project.title, "</h3> <img src=\"").concat(project.img, "\" class=\"project-img\"/>  <p class=\"desc\"> <b>Description:</b> ").concat(project.description, "</p>"); // append the game to the games-container       

    show.appendChild(createDiv);
  }
}

addGamesToPage(projectInfo);

function filteringJavaProjects() {
  deleteChildElements(show);
  var javaProjOnly = projectInfo.filter(function (project) {
    return project.description.includes("Java");
  });
  addGamesToPage(javaProjOnly);
}

function filteringCyberProjects() {
  deleteChildElements(show);
  var cyberProjOnly = projectInfo.filter(function (project) {
    return project.description.includes("security");
  });
  addGamesToPage(cyberProjOnly);
}

function filteringFrontEndProjects() {
  deleteChildElements(show);
  var frontEndProjOnly = projectInfo.filter(function (project) {
    return project.description.includes("HTML") || project.description.includes("CSS") || project.description.includes("JS") || project.description.includes("full-stack");
  });
  addGamesToPage(frontEndProjOnly);
}

function filteringFigmaProjects() {
  deleteChildElements(show);
  var figmaDesignOnly = projectInfo.filter(function (project) {
    return project.description.includes("Figma");
  });
  addGamesToPage(figmaDesignOnly);
}

function addAllGamesToPage() {
  deleteChildElements(show);
  addGamesToPage(projectInfo);
}

var javaButton = document.getElementById("java-btn");
var frontEndButton = document.getElementById("frontEnd-btn");
var figmaButton = document.getElementById("figma-btn");
var cyberButton = document.getElementById("cyber-btn");
var allButton = document.getElementById("all-btn");
javaButton.addEventListener("click", filteringJavaProjects);
frontEndButton.addEventListener("click", filteringFrontEndProjects);
figmaButton.addEventListener("click", filteringFigmaProjects);
cyberButton.addEventListener("click", filteringCyberProjects);
allButton.addEventListener("click", addAllGamesToPage);
var textColor = document.getElementsByClassName("intro");
var bodyParagraphs = document.getElementsByClassName("list");
var textLighter = document.getElementsByClassName("wholeText");
var wordLighter = document.getElementsByClassName("wordsPlay");
var glow = document.getElementsByClassName("glowing");
var buttonDesign = document.getElementsByClassName("seeProj");
var buttonDesignTwo = document.getElementsByClassName("secondButton");
var InfoText = document.getElementsByClassName("personalInfo");

var toggleLightMode = function toggleLightMode() {
  document.body.classList.toggle("lightMode"); // Iterate through each element with the class "intro" and toggle the class

  for (var i = 0; i < textColor.length; i++) {
    textColor[i].classList.toggle("lightModeTwo");
  }

  var _iteratorNormalCompletion = true;
  var _didIteratorError = false;
  var _iteratorError = undefined;

  try {
    for (var _iterator = bodyParagraphs[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
      var para = _step.value;
      para.classList.toggle("lightModeTwo");
    }
  } catch (err) {
    _didIteratorError = true;
    _iteratorError = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion && _iterator["return"] != null) {
        _iterator["return"]();
      }
    } finally {
      if (_didIteratorError) {
        throw _iteratorError;
      }
    }
  }

  var _iteratorNormalCompletion2 = true;
  var _didIteratorError2 = false;
  var _iteratorError2 = undefined;

  try {
    for (var _iterator2 = textLighter[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
      var t = _step2.value;
      t.classList.toggle("lightModeTwo");
    }
  } catch (err) {
    _didIteratorError2 = true;
    _iteratorError2 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion2 && _iterator2["return"] != null) {
        _iterator2["return"]();
      }
    } finally {
      if (_didIteratorError2) {
        throw _iteratorError2;
      }
    }
  }

  var _iteratorNormalCompletion3 = true;
  var _didIteratorError3 = false;
  var _iteratorError3 = undefined;

  try {
    for (var _iterator3 = wordLighter[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
      var w = _step3.value;
      w.classList.toggle("wordsLighter");
    }
  } catch (err) {
    _didIteratorError3 = true;
    _iteratorError3 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion3 && _iterator3["return"] != null) {
        _iterator3["return"]();
      }
    } finally {
      if (_didIteratorError3) {
        throw _iteratorError3;
      }
    }
  }

  var _iteratorNormalCompletion4 = true;
  var _didIteratorError4 = false;
  var _iteratorError4 = undefined;

  try {
    for (var _iterator4 = glow[Symbol.iterator](), _step4; !(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done); _iteratorNormalCompletion4 = true) {
      var g = _step4.value;
      g.classList.toggle("lightGlow");
    }
  } catch (err) {
    _didIteratorError4 = true;
    _iteratorError4 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion4 && _iterator4["return"] != null) {
        _iterator4["return"]();
      }
    } finally {
      if (_didIteratorError4) {
        throw _iteratorError4;
      }
    }
  }

  var _iteratorNormalCompletion5 = true;
  var _didIteratorError5 = false;
  var _iteratorError5 = undefined;

  try {
    for (var _iterator5 = glow[Symbol.iterator](), _step5; !(_iteratorNormalCompletion5 = (_step5 = _iterator5.next()).done); _iteratorNormalCompletion5 = true) {
      var _g = _step5.value;

      _g.classList.toggle("lightGlow");
    }
  } catch (err) {
    _didIteratorError5 = true;
    _iteratorError5 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion5 && _iterator5["return"] != null) {
        _iterator5["return"]();
      }
    } finally {
      if (_didIteratorError5) {
        throw _iteratorError5;
      }
    }
  }

  var _iteratorNormalCompletion6 = true;
  var _didIteratorError6 = false;
  var _iteratorError6 = undefined;

  try {
    for (var _iterator6 = buttonDesign[Symbol.iterator](), _step6; !(_iteratorNormalCompletion6 = (_step6 = _iterator6.next()).done); _iteratorNormalCompletion6 = true) {
      var b = _step6.value;
      b.classList.toggle("lightModeButton");
    }
  } catch (err) {
    _didIteratorError6 = true;
    _iteratorError6 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion6 && _iterator6["return"] != null) {
        _iterator6["return"]();
      }
    } finally {
      if (_didIteratorError6) {
        throw _iteratorError6;
      }
    }
  }

  var _iteratorNormalCompletion7 = true;
  var _didIteratorError7 = false;
  var _iteratorError7 = undefined;

  try {
    for (var _iterator7 = buttonDesignTwo[Symbol.iterator](), _step7; !(_iteratorNormalCompletion7 = (_step7 = _iterator7.next()).done); _iteratorNormalCompletion7 = true) {
      var bTwo = _step7.value;
      bTwo.classList.toggle("lightModeButton");
    }
  } catch (err) {
    _didIteratorError7 = true;
    _iteratorError7 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion7 && _iterator7["return"] != null) {
        _iterator7["return"]();
      }
    } finally {
      if (_didIteratorError7) {
        throw _iteratorError7;
      }
    }
  }

  var _iteratorNormalCompletion8 = true;
  var _didIteratorError8 = false;
  var _iteratorError8 = undefined;

  try {
    for (var _iterator8 = InfoText[Symbol.iterator](), _step8; !(_iteratorNormalCompletion8 = (_step8 = _iterator8.next()).done); _iteratorNormalCompletion8 = true) {
      var info = _step8.value;
      info.classList.toggle("lightModeTwo");
    }
  } catch (err) {
    _didIteratorError8 = true;
    _iteratorError8 = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion8 && _iterator8["return"] != null) {
        _iterator8["return"]();
      }
    } finally {
      if (_didIteratorError8) {
        throw _iteratorError8;
      }
    }
  }
};

var themeButton = document.getElementById("colorMode");
themeButton.addEventListener("click", toggleLightMode);
var animation = {
  revealDistance: 150,
  initialOpacity: 0,
  transitionDelay: 0,
  transitionDuration: '2s',
  transitionProperty: 'all',
  transitionTimingFunction: 'ease'
};
var revealableContainers = document.querySelectorAll(".revealable");

var reveal = function reveal() {
  for (var i = 0; i < revealableContainers.length; i++) {
    var windowHeight = window.innerHeight;
    var topOfRevealableContainer = revealableContainers[i].getBoundingClientRect().top;

    if (topOfRevealableContainer < windowHeight - animation.revealDistance) {
      /* add the active class to the revealableContainer's classlist */
      revealableContainers[i].classList.add("active");
    } else {
      /* remove the active class to the revealableContainer's classlist */
      revealableContainers[i].classList.remove("active");
    }
  }
};

window.addEventListener("scroll", reveal);
/*
let line = document.getElementById("glowingLine");

window.addEventListener('scroll', () => {
    let value = window.scrollY;
    if (value === 0) {
        // Reset the margin when scrolled to the top
        line.style.marginLeft = '10%'; // Set it to the original position
    } else {
        // Change the margin based on the scroll position
        line.style.marginLeft = value * 2.5 + 'px';
    }
});

*/