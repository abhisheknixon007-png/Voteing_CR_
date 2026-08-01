import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DB_DIR = path.join(__dirname, 'server');
const DB_FILE = path.join(DB_DIR, 'database.json');

const INITIAL_CANDIDATES = [
  { id: '252U1R6179', regNum: '252U1R6179', name: 'NARAGONI RAHUL KUMAR', gender: 'male' },
  { id: '252U1R6186', regNum: '252U1R6186', name: 'NUKALA PRANITHA', gender: 'female' },
  { id: '252U1R6296', regNum: '252U1R6296', name: 'ARIGELA SAI SUJEETH', gender: 'male' },
  { id: '252U1R6188', regNum: '252U1R6188', name: 'OTIKUNTA MAHITHA', gender: 'female' },
  { id: '252U1R6183', regNum: '252U1R6183', name: 'NEMALI ABHISHEK', gender: 'male' },
];

const SEEDED_ROSTER = [
  { regNum: "252U1R6165", name: "MOHAMMED SAHIR" },
  { regNum: "252U1R6166", name: "MOHAMMED SHAHRUKH" },
  { regNum: "252U1R6167", name: "MOHAMMED SUFIYAN" },
  { regNum: "252U1R6168", name: "MOKA HARSHAVARDHAN" },
  { regNum: "252U1R6169", name: "MUDHAM JASWANTH" },
  { regNum: "252U1R6170", name: "MUNUGOTI SATHWIKA" },
  { regNum: "252U1R6171", name: "MUPPU SIDDARTHA" },
  { regNum: "252U1R6172", name: "MUSANI DEEPAK REDDY" },
  { regNum: "252U1R6173", name: "MUTHINA ABHILASH" },
  { regNum: "252U1R6174", name: "MUTHYAMPET RAGHAVA" },
  { regNum: "252U1R6175", name: "NAGULA RITHISH RAJ" },
  { regNum: "252U1R6176", name: "NAGULAPALLI TULASI RAMA DURGA GANESH" },
  { regNum: "252U1R6177", name: "NALLA MANIDEEP" },
  { regNum: "252U1R6178", name: "NANDIREDDY NIRMAL KUMAR REDDY" },
  { regNum: "252U1R6179", name: "NARAGONI RAHUL KUMAR" },
  { regNum: "252U1R6180", name: "NARRA CHAITHRIKA" },
  { regNum: "252U1R6181", name: "NAYAKAL SHIVA SHANKAR" },
  { regNum: "252U1R6182", name: "NELLI ARUN" },
  { regNum: "252U1R6183", name: "NEMALI ABHISHEK" },
  { regNum: "252U1R6184", name: "NEYYEGAPULA JASWANTH" },
  { regNum: "252U1R6185", name: "NUKALA KARTHIK" },
  { regNum: "252U1R6186", name: "NUKALA PRANITHA" },
  { regNum: "252U1R6187", name: "OMI MAJHI" },
  { regNum: "252U1R6188", name: "OTIKUNTA MAHITHA" },
  { regNum: "252U1R6189", name: "PADAGALA JASHWANTH" },
  { regNum: "252U1R6190", name: "PAMARTHI SRI SAKETH" },
  { regNum: "252U1R6191", name: "PAMULA SATHVIKA" },
  { regNum: "252U1R6192", name: "PANUGANTI LOKESH" },
  { regNum: "252U1R6193", name: "PAPPALA PRABHAS" },
  { regNum: "252U1R6194", name: "PARASHAMONI HARSHA" },
  { regNum: "252U1R6195", name: "PARNATI NEERAJ" },
  { regNum: "252U1R6196", name: "PARSHA VIVEK" },
  { regNum: "252U1R6197", name: "PARSHARAMGARI ASHWIKA" },
  { regNum: "252U1R6198", name: "PATLOLU VEERABHADRAPPA" },
  { regNum: "252U1R6199", name: "PATTI SREE DHANALAKSHMI" },
  { regNum: "252U1R6200", name: "PAVIRALA DHEEMAN YADAV" },
  { regNum: "252U1R6201", name: "PEDDINTI VIJAYA LAXMI YADAV" },
  { regNum: "252U1R6202", name: "PENUMATCHA TANUSREE" },
  { regNum: "252U1R6203", name: "PERABOINA KAVERI" },
  { regNum: "252U1R6204", name: "PERNI HEMANTH" },
  { regNum: "252U1R6205", name: "PILLI DEVA RAJ KUMAR" },
  { regNum: "252U1R6206", name: "PINNINTI MOHAN" },
  { regNum: "252U1R6207", name: "POKALA SRI RAM THARUN" },
  { regNum: "252U1R6208", name: "POLAKI SAMPATH" },
  { regNum: "252U1R6209", name: "PRANAV ADITHYA INJAPURI" },
  { regNum: "252U1R6210", name: "PRATHIK PATIL" },
  { regNum: "252U1R6211", name: "PULLACHERUVU RAHUL KUMAAR" },
  { regNum: "252U1R6212", name: "PUPPALA RISHI DATTA" },
  { regNum: "252U1R6213", name: "PUTHETI NIKHILESH" },
  { regNum: "252U1R6214", name: "RACHAPUDI STALIN" },
  { regNum: "252U1R6215", name: "RACHURI ROHITH" },
  { regNum: "252U1R6216", name: "RAGHUMANDA GANESH" },
  { regNum: "252U1R6296", name: "ARIGELA SAI SUJEETH" }
];

const FEMALE_KEYWORDS = [
  'PRANITHA', 'MAHITHA', 'SATHWIKA', 'ASHWIKA', 'LAXMI', 'TANUSREE', 
  'KAVERI', 'CHAITHRIKA', 'DHANALAKSHMI', 'PRANATHI', 'ANITHA', 'DEVI', 
  'KUMARI', 'LAKSHMI', 'PRIYA', 'SATHVIKA', 'VIJAYA', 'TULASI', 'SWATHI',
  'POOJITHA', 'DIVYA', 'GAYATHRI', 'KAVYASRI', 'HARIKA', 'SHRAVANI'
];

function detectGender(candidateName, explicitGender) {
  if (explicitGender && (explicitGender.toLowerCase() === 'female' || explicitGender.toLowerCase() === 'male')) {
    return explicitGender.toLowerCase();
  }
  const upper = (candidateName || '').toUpperCase();
  const isFemale = FEMALE_KEYWORDS.some(kw => upper.includes(kw));
  return isFemale ? 'female' : 'male';
}

// Read DB from disk
function readDatabase() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  let db;
  if (!fs.existsSync(DB_FILE)) {
    const maleCands = INITIAL_CANDIDATES.filter(c => c.gender === 'male');
    const femaleCands = INITIAL_CANDIDATES.filter(c => c.gender === 'female');
    db = {
      candidates: INITIAL_CANDIDATES,
      roster: SEEDED_ROSTER,
      votes: SEEDED_ROSTER.slice(0, 30).map((student, index) => ({
        registrationNumber: student.regNum,
        studentName: student.name,
        maleCandidateId: maleCands[index % maleCands.length].id,
        femaleCandidateId: femaleCands[index % femaleCands.length].id,
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString()
      }))
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
    return db;
  }

  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    db = JSON.parse(data);
  } catch (err) {
    console.error('Error reading database file, creating fresh DB:', err);
    db = { candidates: INITIAL_CANDIDATES, roster: SEEDED_ROSTER, votes: [] };
  }

  let changed = false;

  // Migration: Ensure all candidates have valid gender assigned
  db.candidates = db.candidates.map(c => {
    const inferred = detectGender(c.name, c.gender);
    if (c.gender !== inferred) {
      changed = true;
      return { ...c, gender: inferred };
    }
    return c;
  });

  // Migration: Ensure votes have both maleCandidateId and femaleCandidateId
  const maleCands = db.candidates.filter(c => c.gender === 'male');
  const femaleCands = db.candidates.filter(c => c.gender === 'female');
  const defaultMaleId = maleCands.length > 0 ? maleCands[0].id : '';
  const defaultFemaleId = femaleCands.length > 0 ? femaleCands[0].id : '';

  db.votes = db.votes.map(v => {
    if (v.candidateId && (!v.maleCandidateId || !v.femaleCandidateId)) {
      changed = true;
      const cand = db.candidates.find(c => c.id === v.candidateId);
      if (cand && cand.gender === 'female') {
        return {
          registrationNumber: v.registrationNumber,
          studentName: v.studentName,
          maleCandidateId: v.maleCandidateId || defaultMaleId,
          femaleCandidateId: v.candidateId,
          timestamp: v.timestamp
        };
      } else {
        return {
          registrationNumber: v.registrationNumber,
          studentName: v.studentName,
          maleCandidateId: v.candidateId || v.maleCandidateId || defaultMaleId,
          femaleCandidateId: v.femaleCandidateId || defaultFemaleId,
          timestamp: v.timestamp
        };
      }
    }
    return v;
  });

  if (changed) {
    writeDatabase(db);
  }

  return db;
}

// Write DB to disk
function writeDatabase(db) {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// --- REST API ENDPOINTS ---

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', server: 'Node.js Express Backend', timestamp: new Date() });
});

// Get Candidates
app.get('/api/candidates', (req, res) => {
  const db = readDatabase();
  res.json(db.candidates);
});

// Get Student Roster
app.get('/api/roster', (req, res) => {
  const db = readDatabase();
  res.json(db.roster);
});

// Roster Lookup by Reg Number
app.get('/api/roster/lookup/:regNum', (req, res) => {
  const formattedReg = req.params.regNum.trim().toUpperCase();
  const db = readDatabase();
  const match = db.roster.find(s => s.regNum.toUpperCase() === formattedReg);
  if (match) {
    res.json(match);
  } else {
    res.status(404).json({ error: 'Student not found in roster' });
  }
});

// Student Login (Strict Authorization)
app.post('/api/student/login', (req, res) => {
  const { registrationNumber, name } = req.body;
  if (!registrationNumber || !registrationNumber.trim()) {
    return res.status(400).json({ error: 'Registration number is required.' });
  }

  const formattedReg = registrationNumber.trim().toUpperCase();
  const db = readDatabase();

  const rosterStudent = db.roster.find(s => s.regNum.toUpperCase() === formattedReg);
  if (!rosterStudent) {
    return res.status(403).json({ 
      error: `Access Denied: Registration Number '${formattedReg}' is not in the authorized student list. Only registered students are allowed.` 
    });
  }

  const hasVoted = db.votes.some(v => v.registrationNumber === formattedReg);

  res.json({
    registrationNumber: formattedReg,
    name: rosterStudent.name || (name && name.trim()),
    hasVoted
  });
});

// Submit Dual Votes (1 Male + 1 Female Candidate)
app.post('/api/vote', (req, res) => {
  const { registrationNumber, name, maleCandidateId, femaleCandidateId } = req.body;
  if (!registrationNumber || !name || !maleCandidateId || !femaleCandidateId) {
    return res.status(400).json({ error: 'Both Male and Female candidate selections are required.' });
  }

  const formattedReg = registrationNumber.trim().toUpperCase();
  const db = readDatabase();

  // Validate Roster
  const rosterStudent = db.roster.find(s => s.regNum.toUpperCase() === formattedReg);
  if (!rosterStudent) {
    return res.status(403).json({ error: 'Access Denied: Student is not authorized.' });
  }

  // Duplicate Check
  if (db.votes.some(v => v.registrationNumber === formattedReg)) {
    return res.status(400).json({ error: 'You have already voted. Your votes cannot be submitted or changed again.' });
  }

  // Candidate Checks
  const maleCand = db.candidates.find(c => c.id === maleCandidateId && c.gender === 'male');
  if (!maleCand) {
    return res.status(400).json({ error: 'Invalid Male candidate selection.' });
  }

  const femaleCand = db.candidates.find(c => c.id === femaleCandidateId && c.gender === 'female');
  if (!femaleCand) {
    return res.status(400).json({ error: 'Invalid Female candidate selection.' });
  }

  const newVote = {
    registrationNumber: formattedReg,
    studentName: rosterStudent.name || name.trim(),
    maleCandidateId,
    femaleCandidateId,
    timestamp: new Date().toISOString()
  };

  db.votes.push(newVote);
  writeDatabase(db);

  res.json({ success: true, message: 'Votes recorded successfully.' });
});

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    res.json({ success: true, token: 'admin-secret-token' });
  } else {
    res.status(401).json({ error: 'Invalid username or password.' });
  }
});

// Admin Stats - Grouped by Gender (Male CR & Female CR)
app.get('/api/admin/stats', (req, res) => {
  const db = readDatabase();
  const totalVotes = db.votes.length; // Number of ballots casted

  const maleCandidates = db.candidates.filter(c => c.gender === 'male');
  const femaleCandidates = db.candidates.filter(c => c.gender === 'female');

  const maleResults = maleCandidates.map(candidate => {
    const votesCount = db.votes.filter(v => v.maleCandidateId === candidate.id).length;
    const percentage = totalVotes > 0 ? ((votesCount / totalVotes) * 100).toFixed(1) : '0.0';
    return {
      ...candidate,
      votesCount,
      percentage: parseFloat(percentage)
    };
  });

  const femaleResults = femaleCandidates.map(candidate => {
    const votesCount = db.votes.filter(v => v.femaleCandidateId === candidate.id).length;
    const percentage = totalVotes > 0 ? ((votesCount / totalVotes) * 100).toFixed(1) : '0.0';
    return {
      ...candidate,
      votesCount,
      percentage: parseFloat(percentage)
    };
  });

  // Calculate Male Winners
  let highestMaleVotes = -1;
  let maleWinners = [];
  maleResults.forEach(c => {
    if (c.votesCount > highestMaleVotes) {
      highestMaleVotes = c.votesCount;
      maleWinners = [c.id];
    } else if (c.votesCount === highestMaleVotes && highestMaleVotes > 0) {
      maleWinners.push(c.id);
    }
  });

  // Calculate Female Winners
  let highestFemaleVotes = -1;
  let femaleWinners = [];
  femaleResults.forEach(c => {
    if (c.votesCount > highestFemaleVotes) {
      highestFemaleVotes = c.votesCount;
      femaleWinners = [c.id];
    } else if (c.votesCount === highestFemaleVotes && highestFemaleVotes > 0) {
      femaleWinners.push(c.id);
    }
  });

  const maleWithWinners = maleResults.map(c => ({
    ...c,
    isWinner: maleWinners.includes(c.id) && highestMaleVotes > 0
  })).sort((a, b) => b.votesCount - a.votesCount);

  const femaleWithWinners = femaleResults.map(c => ({
    ...c,
    isWinner: femaleWinners.includes(c.id) && highestFemaleVotes > 0
  })).sort((a, b) => b.votesCount - a.votesCount);

  const allResults = [...maleWithWinners, ...femaleWithWinners];

  res.json({
    totalVotes,
    results: allResults,
    maleResults: maleWithWinners,
    femaleResults: femaleWithWinners
  });
});

// Admin Audit Logs
app.get('/api/admin/logs', (req, res) => {
  const db = readDatabase();
  const enrichedLogs = db.votes.map(v => {
    const maleCandidate = db.candidates.find(c => c.id === v.maleCandidateId);
    const femaleCandidate = db.candidates.find(c => c.id === v.femaleCandidateId);
    return {
      ...v,
      maleCandidateName: maleCandidate ? `${maleCandidate.name} (${maleCandidate.regNum || maleCandidate.id})` : 'None',
      femaleCandidateName: femaleCandidate ? `${femaleCandidate.name} (${femaleCandidate.regNum || femaleCandidate.id})` : 'None'
    };
  }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  res.json(enrichedLogs);
});

// Admin Candidate CRUD (Supports Gender)
app.post('/api/admin/candidates', (req, res) => {
  const { regNum, name, gender } = req.body;
  if (!regNum || !regNum.trim()) return res.status(400).json({ error: 'Registration number required.' });
  const formattedReg = regNum.trim().toUpperCase();
  const db = readDatabase();

  let candName = name ? name.trim() : '';
  if (!candName) {
    const match = db.roster.find(s => s.regNum.toUpperCase() === formattedReg);
    if (match) candName = match.name;
  }
  if (!candName) return res.status(400).json({ error: 'Candidate name is required.' });

  if (db.candidates.some(c => c.id.toUpperCase() === formattedReg)) {
    return res.status(400).json({ error: `Candidate ${formattedReg} is already nominated.` });
  }

  const candGender = detectGender(candName, gender);

  const newCandidate = { id: formattedReg, regNum: formattedReg, name: candName, gender: candGender };
  db.candidates.push(newCandidate);

  // Add to roster if missing
  if (!db.roster.some(s => s.regNum.toUpperCase() === formattedReg)) {
    db.roster.push({ regNum: formattedReg, name: candName });
  }

  writeDatabase(db);
  res.json(newCandidate);
});

app.put('/api/admin/candidates/:id', (req, res) => {
  const { name, gender } = req.body;
  const candidateId = req.params.id;
  if (!name || !name.trim()) return res.status(400).json({ error: 'Candidate name cannot be empty.' });

  const db = readDatabase();
  const candidate = db.candidates.find(c => c.id === candidateId);
  if (!candidate) return res.status(404).json({ error: 'Candidate not found.' });

  candidate.name = name.trim();
  if (gender && (gender.toLowerCase() === 'male' || gender.toLowerCase() === 'female')) {
    candidate.gender = gender.toLowerCase();
  }
  writeDatabase(db);
  res.json(candidate);
});

app.delete('/api/admin/candidates/:id', (req, res) => {
  const candidateId = req.params.id;
  const db = readDatabase();
  db.candidates = db.candidates.filter(c => c.id !== candidateId);
  writeDatabase(db);
  res.json({ success: true });
});

// Admin Roster CRUD
app.post('/api/admin/roster', (req, res) => {
  const { regNum, name } = req.body;
  if (!regNum || !name) return res.status(400).json({ error: 'Registration number and name are required.' });
  const formattedReg = regNum.trim().toUpperCase();
  const db = readDatabase();

  if (db.roster.some(s => s.regNum.toUpperCase() === formattedReg)) {
    return res.status(400).json({ error: `Student ${formattedReg} already in roster.` });
  }

  db.roster.push({ regNum: formattedReg, name: name.trim() });
  writeDatabase(db);
  res.json({ success: true });
});

app.put('/api/admin/roster/:regNum', (req, res) => {
  const { name } = req.body;
  const formattedReg = req.params.regNum.trim().toUpperCase();
  const db = readDatabase();

  const student = db.roster.find(s => s.regNum.toUpperCase() === formattedReg);
  if (!student) return res.status(404).json({ error: 'Student not found.' });

  student.name = name.trim();

  // Also update in candidate list and votes log
  const candidate = db.candidates.find(c => c.id.toUpperCase() === formattedReg);
  if (candidate) candidate.name = name.trim();

  db.votes.forEach(v => {
    if (v.registrationNumber === formattedReg) v.studentName = name.trim();
  });

  writeDatabase(db);
  res.json({ success: true });
});

app.delete('/api/admin/roster/:regNum', (req, res) => {
  const formattedReg = req.params.regNum.trim().toUpperCase();
  const db = readDatabase();
  db.roster = db.roster.filter(s => s.regNum.toUpperCase() !== formattedReg);
  writeDatabase(db);
  res.json({ success: true });
});

// Admin Vote Edit / Delete Override (Supports Dual Candidates)
app.put('/api/admin/vote/:regNum', (req, res) => {
  const { maleCandidateId, femaleCandidateId } = req.body;
  const formattedReg = req.params.regNum.trim().toUpperCase();
  const db = readDatabase();

  const vote = db.votes.find(v => v.registrationNumber === formattedReg);
  if (!vote) return res.status(404).json({ error: 'Vote record not found.' });

  if (maleCandidateId) vote.maleCandidateId = maleCandidateId;
  if (femaleCandidateId) vote.femaleCandidateId = femaleCandidateId;
  vote.timestamp = new Date().toISOString();

  writeDatabase(db);
  res.json({ success: true });
});

app.delete('/api/admin/vote/:regNum', (req, res) => {
  const formattedReg = req.params.regNum.trim().toUpperCase();
  const db = readDatabase();
  db.votes = db.votes.filter(v => v.registrationNumber !== formattedReg);
  writeDatabase(db);
  res.json({ success: true });
});

// Admin Reset Election
app.post('/api/admin/reset', (req, res) => {
  const db = readDatabase();
  db.votes = [];
  writeDatabase(db);
  res.json({ success: true, message: 'Election reset successfully.' });
});

app.listen(PORT, () => {
  console.log(`🚀 Class Representative Election Backend Server running on http://localhost:${PORT}`);
});
