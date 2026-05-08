import React, { useState, useEffect, useRef } from 'react';
import {
  Box, Typography, Button, Divider, CircularProgress,
  Grid, Paper, Stack, Table, TableBody, TableCell,
  TableHead, TableRow,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useNavigate } from 'react-router-dom';
import * as pdfjsLib from 'pdfjs-dist';
import promptDesignBadge from '../assets/images/Picture1.png';
import '../print.css';

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

/* ─── PDF CANVAS RENDERER ─────────────────────────────────────────────────── */
const CertCanvas = ({ src, fixRotation = 0 }) => {
  const wrapperRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [imgSrc, setImgSrc] = useState(null);
  const [aspectRatio, setAspectRatio] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const render = async () => {
      await new Promise((r) => requestAnimationFrame(r));
      if (cancelled) return;
      try {
        const pdf = await pdfjsLib.getDocument(src).promise;
        if (cancelled) return;
        const page = await pdf.getPage(1);
        if (cancelled) return;

        const rotation = page.rotate ?? 0;
        const unscaled = page.getViewport({ scale: 1, rotation });
        if (!unscaled.width || !unscaled.height) throw new Error('Invalid page dimensions');

        const FIXED_SCALE = 2;
        const viewport = page.getViewport({ scale: FIXED_SCALE, rotation });

        const offscreen = document.createElement('canvas');
        offscreen.width = Math.round(viewport.width);
        offscreen.height = Math.round(viewport.height);
        await page.render({ canvasContext: offscreen.getContext('2d'), viewport }).promise;

        let finalCanvas = offscreen;
        if (fixRotation !== 0) {
          // PDFs printed from web pages (e.g. Microsoft Learn) store landscape
          // content inside a portrait page with no /Rotate entry. fixRotation
          // corrects the display by rotating the rendered bitmap.
          const rad = (fixRotation * Math.PI) / 180;
          const absRot = Math.abs(fixRotation) % 360;
          const rotated = document.createElement('canvas');
          if (absRot === 90 || absRot === 270) {
            rotated.width = offscreen.height;
            rotated.height = offscreen.width;
          } else {
            rotated.width = offscreen.width;
            rotated.height = offscreen.height;
          }
          const rctx = rotated.getContext('2d');
          rctx.translate(rotated.width / 2, rotated.height / 2);
          rctx.rotate(rad);
          rctx.drawImage(offscreen, -offscreen.width / 2, -offscreen.height / 2);
          finalCanvas = rotated;
        }

        if (!cancelled) {
          setAspectRatio(finalCanvas.width / finalCanvas.height);
          setImgSrc(finalCanvas.toDataURL('image/png'));
          setLoading(false);
        }
      } catch {
        if (!cancelled) { setLoading(false); setError(true); }
      }
    };
    render();
    return () => { cancelled = true; };
  }, [src, fixRotation]);

  return (
    <Box ref={wrapperRef} sx={{ bgcolor: '#f8f8f8', width: '100%' }}>
      {loading && !error && (
        <Box
          className="cert-loading"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200 }}
        >
          <CircularProgress size={24} sx={{ color: '#6B0000' }} />
        </Box>
      )}
      {error && (
        <Box sx={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: 1.5, height: 200,
        }}>
          <PictureAsPdfIcon sx={{ fontSize: 40, color: '#B71C1C', opacity: 0.7 }} />
          <Typography sx={{ color: '#999', fontSize: '0.8rem' }}>Preview unavailable</Typography>
          <Button
            component="a"
            href={src}
            target="_blank"
            rel="noreferrer"
            size="small"
            variant="outlined"
            endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
            sx={{ fontSize: '0.72rem', fontWeight: 700, borderColor: '#B71C1C', color: '#B71C1C' }}
          >
            View PDF
          </Button>
        </Box>
      )}
      {imgSrc && (
        <Box
          component="img"
          src={imgSrc}
          alt="Certificate preview"
          sx={{
            width: '100%',
            height: 'auto',
            display: 'block',
            aspectRatio: aspectRatio ? `${aspectRatio}` : 'auto',
          }}
        />
      )}
    </Box>
  );
};

const ACCENT = '#6B0000';
const GITHUB_REPO = 'https://github.com/laxshi24/PPW_Portfolio.git';

/* ─── DATA ─────────────────────────────────────────────────────────────────── */

const reflections = [
  {
    count: '01', title: 'Introduction to PPW',
    content: 'At the beginning of this module, I understood that the professional world requires much more than academic knowledge. This lesson helped me realize the importance of soft skills, discipline, communication, and self-presentation. Before following this module, I mainly focused on technical and academic development, but now I understand that professional readiness also includes attitude, responsibility, and confidence. This learning changed my thinking by making me more aware of the qualities needed to succeed in a workplace. In my future career, this understanding will help me prepare myself not only as a skilled person but also as a professional individual.',
  },
  {
    count: '02', title: 'Business and Social Etiquette',
    content: 'From this topic, I learned how professional behavior and proper etiquette affect workplace relationships. I understood the importance of greetings, respectful communication, active listening, body language, and polite interaction. This topic taught me that small actions can create a strong impression. It changed my thinking because I realized that etiquette is not only about being formal, but also about showing respect and professionalism. In my future career, these skills will help me build better relationships with colleagues, clients, and supervisors.',
  },
  {
    count: '03', title: 'Personal Grooming',
    content: 'This lesson showed me that personal grooming is an important part of professionalism. I learned that dressing neatly, maintaining hygiene, and presenting myself appropriately can influence first impressions in interviews and workplace settings. Earlier, I thought grooming was only about appearance, but this topic helped me understand that it also reflects confidence, discipline, and respect for the professional environment. In the future, this learning will help me present myself more confidently and appropriately in formal situations.',
  },
  {
    count: '04', title: 'Business Communication',
    content: 'This topic helped me understand that communication in the professional world must be clear, formal, and purposeful. I learned that workplace communication is different from casual communication because it requires proper tone, structure, and clarity. This changed my thinking because I realized that communication is not only about speaking or writing, but also about making the message easy to understand and suitable for the situation. In my future career, this skill will help me communicate more effectively with teams, clients, and employers.',
  },
  {
    count: '05', title: 'Presentation Skills',
    content: 'From this topic, I learned that a good presentation should have a clear structure, simple slides, and a strong conclusion. I also understood that the presenter is more important than the slide design because the main message should come through confident speaking and clear explanation. This lesson changed my thinking because I used to focus mainly on making slides look attractive, but now I understand that delivery, confidence, and audience engagement matter just as much. In my future career, this will help me present ideas, explain projects, and communicate professionally.',
  },
  {
    count: '06', title: 'Professional Writing: Email, Memo, and Resignation Letter',
    content: 'This lesson taught me how to write professionally in workplace situations. I learned that emails, memos, and resignation letters should be formal, clear, polite, and concise. I also understood that tone is very important in professional writing because written communication creates a lasting impression. This topic changed my thinking by showing me that professional writing is not only about grammar, but also about respect, clarity, and purpose. In my future career, this knowledge will help me handle workplace communication more responsibly and professionally.',
  },
  {
    count: '07', title: 'Telephone Etiquette and Telephone Interviews',
    content: 'This topic taught me how to prepare for professional phone calls and telephone interviews. I learned the importance of being prepared, keeping documents ready, choosing a quiet place, speaking clearly, listening carefully, and ending the conversation politely. This changed my thinking because I realized that phone interviews also require professionalism and preparation, even if there is no face-to-face interaction. In my future career, this will help me handle virtual interviews and professional calls with greater confidence.',
  },
  {
    count: '08', title: 'Report Writing',
    content: 'From this topic, I learned that report writing should be structured, factual, relevant, and neutral. I understood that a good report should include only useful information and avoid unnecessary personal opinions or emotional language. This lesson changed my thinking because I realized that professional writing must support decision-making and provide clear information. In my future career, this will help me prepare organized and professional reports when presenting findings or project details.',
  },
  {
    count: '09', title: 'CV Preparation',
    content: 'This lesson taught me how to prepare a professional CV that is neat, clear, and well-structured. I learned that a CV should present qualifications, skills, and experience in a readable and professional way. I also understood the importance of using proper formatting and sending the CV as a PDF. This topic changed my thinking because I started to see the CV as more than just a document; it is a professional introduction to employers. In my future career, this learning will help me create stronger applications and present myself more effectively.',
  },
  {
    count: '10', title: 'LinkedIn and GitHub',
    content: 'This topic helped me understand the importance of creating a professional online presence. I learned that LinkedIn is useful for networking and career opportunities, while GitHub can be used to show practical work and technical ability. This changed my thinking because I realized that career development today is not limited to certificates and CVs. Employers also look at online profiles and practical evidence of skills. In my future career, this will encourage me to build a stronger professional identity online and stay more visible in the industry.',
  },
  {
    count: '11', title: 'Interview Skills',
    content: 'This lesson taught me how to face interviews with confidence and preparation. I learned that interview success depends on understanding my own strengths, preparing answers, maintaining body language, and speaking clearly. This topic changed my thinking because I understood that confidence is built through practice and preparation, not by chance. In my future career, this will help me perform better in interviews and present myself in a more professional way.',
  },
  {
    count: '12', title: 'Conducting Meetings',
    content: 'From this topic, I learned how meetings should be organized and handled professionally. I understood the importance of planning, following an agenda, respecting time, and participating in discussions effectively. This changed my thinking because I realized that meetings should have a clear purpose and should support teamwork and decision-making. In my future career, this knowledge will help me participate more actively and professionally in team discussions and workplace meetings.',
  },
  {
    count: '13', title: 'Negotiation and Conflict Resolution',
    content: 'This topic taught me the importance of handling disagreements in a calm and professional way. I learned that negotiation and conflict resolution require patience, listening, understanding different views, and focusing on solutions instead of emotions. This changed my thinking because I realized that conflict is not always negative if it is managed correctly. In my future career, this will help me work better in teams, solve problems more effectively, and maintain professional relationships even during challenging situations.',
  },
];

const overallReflection = 'Overall, the PPW module helped me grow both personally and professionally. I learned that success in the professional world depends on communication, confidence, etiquette, writing ability, presentation skills, and the ability to work with others. This module improved my awareness of workplace expectations and made me more confident about preparing for my future career. It also encouraged me to continue improving myself not only as a student, but also as a future professional.';

const careerIntro = 'My career goal is to become a professional Software Engineer and grow into a highly skilled technology specialist in the IT industry. I am passionate about building reliable, scalable, and meaningful software solutions that solve real problems for users. I want to continuously improve my technical, analytical, and professional skills so that I can build a successful and meaningful career in the software engineering field.';

const careerGoals = [
  {
    period: 'Short-Term',
    title: 'Short-Term Goals',
    content: 'In the short term, I plan to successfully complete my degree and further strengthen my software engineering knowledge and practical experience. I want to improve my skills in web development, programming, algorithms, system design, and project presentation. I also plan to develop my communication, presentation, and interview skills so that I can confidently face professional opportunities.\n\nAnother important short-term goal is to update my portfolio with my recent projects and present my work in a more professional and structured way. I also hope to participate in more software-related learning opportunities such as workshops, online courses, and certifications to strengthen both my technical and soft skills.',
  },
  {
    period: 'Medium-Term',
    title: 'Medium-Term Goals',
    content: 'In the next few years, I want to work as a Software Engineer in a professional company where I can gain industry experience and work on real-world software products. I want to improve my ability to solve complex technical problems, collaborate effectively with teams, and build strong software solutions through good engineering practices.\n\nI also want to build a strong professional identity by continuously improving my development skills, learning new tools and technologies, and staying updated with current software trends and industry expectations.',
  },
  {
    period: 'Long-Term',
    title: 'Long-Term Goals',
    content: 'My long-term goal is to become a senior Software Engineer or technical lead who can contribute to major projects and mentor others. I want to become someone who builds reliable and impactful software systems and brings innovation to the field. I also hope to continue learning, growing, and adapting so that I can build a successful, stable, and meaningful long-term career in the software engineering industry.',
  },
];

const roadmap = [
  {
    timePeriod: 'Short-Term',
    careerGoal: 'Complete degree successfully and strengthen foundation in software engineering',
    skills: 'Web development, programming, algorithms, system design, communication, presentation',
    actions: 'Update portfolio, join workshops, complete online courses, improve interview skills',
    outcome: 'Stronger portfolio, improved confidence, better readiness for internships and job opportunities',
  },
  {
    timePeriod: 'Medium-Term',
    careerGoal: 'Work as a Software Engineer and gain industry experience',
    skills: 'Collaboration, problem solving, software architecture, professional communication, modern development tools',
    actions: 'Join a professional company, work on real-world projects, improve development workflow, stay updated with trends',
    outcome: 'Practical industry experience, stronger professional identity, improved engineering skills',
  },
  {
    timePeriod: 'Long-Term',
    careerGoal: 'Become a senior Software Engineer or technical lead',
    skills: 'Leadership, mentoring, strategic thinking, innovation, advanced software engineering knowledge',
    actions: 'Continue learning, contribute to major projects, guide others, adapt to industry changes',
    outcome: 'Career growth, leadership opportunities, meaningful contribution to the software industry',
  },
];

const actionPlan = 'To achieve these goals, I will continue improving my technical and creative skills, build a strong and updated portfolio, gain more practical experience through projects and internships, improve my communication and confidence, follow industry trends, and prepare well for interviews and job opportunities. I will also stay committed to continuous learning so that I can grow both personally and professionally.';

const cvEducation = [
  { degree: 'BSc (Hons) in Information Technology (Specializing in Information Technology)', institution: 'Sri Lanka Institute of Information Technology (SLIIT)', period: '2022 – Present' },
  { degree: 'Diploma in Information Technology (DiTec)', institution: 'Sri Lanka Institute of Information Technology (SLIIT)', period: '2022 – 2024' },
  { degree: 'G.C.E. Advanced Level (A/L)', institution: "Udupiddy Girls' College", period: '2019' },
  { degree: 'G.C.E. Ordinary Level (O/L)', institution: "Udupiddy Girls' College", period: '2016' },
];

const cvResponsibilities = [
  'Contributed to multiple software development projects, assisting in development, testing, and deployment of solutions.',
  'Demonstrated excellent technical skills, adaptability, and a proactive approach to learning.',
  'Collaborated seamlessly with cross-functional teams to meet project deadlines.',
  'Actively participated in team meetings and assisted in implementing project requirements effectively.',
  'Built and maintained features with a disciplined work ethic and commitment to excellence.',
  'Earned commendation from supervisors and peers for strong collaboration and communication skills.',
];

const cvSkills = [
  { group: 'Frontend', items: 'HTML • CSS • JavaScript • React • Next.js • Angular • Tailwind CSS • MUI' },
  { group: 'Backend', items: 'Node.js • Express.js • Spring Boot' },
  { group: 'Mobile', items: 'Flutter' },
  { group: 'AI / ML', items: 'Python • Machine Learning' },
  { group: 'Databases', items: 'MongoDB • MySQL' },
  { group: 'Tools', items: 'Git • GitHub • Figma' },
];

const otherCerts = [
  { title: 'AWS AI Practitioner Challenge', issuer: 'Udacity / Accenture', date: 'April 6, 2026', category: 'AI & Cloud', skills: 'Cloud computing, AI fundamentals', pdf: '/certificates/AWS.pdf' },
  { title: 'Get Started with Power Apps Canvas Apps', issuer: 'Microsoft Learn', date: 'April 6, 2026', category: 'Low-Code / Cloud', skills: 'Power Apps, Low-code development', pdf: '/certificates/PowerApps_Microsoft.pdf', fixRotation: 90 },
];

/* ─── SHARED COMPONENTS ─────────────────────────────────────────────────────── */

const Overline = ({ children }) => (
  <Typography sx={{
    fontWeight: 700, letterSpacing: 3, fontSize: '0.72rem',
    color: 'text.secondary', textTransform: 'uppercase', display: 'block', mb: 1,
  }}>
    {children}
  </Typography>
);

const AccentHeading = ({ children, accentWord }) => {
  if (!accentWord) {
    return (
      <Typography variant="h3" sx={{ fontWeight: 900, fontSize: { xs: '1.9rem', md: '2.4rem' }, lineHeight: 1.1, mb: 2.5, color: '#111' }}>
        {children}
      </Typography>
    );
  }
  const text = String(children);
  const idx = text.lastIndexOf(accentWord);
  const before = text.slice(0, idx);
  const after = text.slice(idx + accentWord.length);
  return (
    <Typography variant="h3" sx={{ fontWeight: 900, fontSize: { xs: '1.9rem', md: '2.4rem' }, lineHeight: 1.1, mb: 2.5, color: '#111' }}>
      {before}
      <Box component="span" sx={{ color: ACCENT, fontStyle: 'italic' }}>{accentWord}</Box>
      {after}
    </Typography>
  );
};

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────── */

const PrintView = () => {
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);
  const dateStr = new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'numeric', day: 'numeric' });

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Wait until all PDF canvases have finished rendering
      await new Promise((resolve) => {
        const check = () => {
          const spinners = document.querySelectorAll('#pdf-content .cert-loading');
          if (spinners.length === 0) resolve();
          else setTimeout(check, 200);
        };
        setTimeout(check, 300);
      });

      const { default: html2pdf } = await import('html2pdf.js');
      const element = document.getElementById('pdf-content');
      await html2pdf().set({
        margin: [12, 12, 12, 12],
        filename: 'IT22596802_Laxshika_Sivalingam_PPW_Portfolio.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          logging: false,
          windowWidth: 860,
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: {
          mode: ['avoid-all', 'css', 'legacy'],
          avoid: ['.cert-card-block'],
        },
      }).from(element).save();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh' }}>

      {/* ── Action bar (screen only) ── */}
      <Box className="print-actions" sx={{
        position: 'sticky', top: 0, zIndex: 1200,
        bgcolor: 'white', borderBottom: `2px solid ${ACCENT}`,
        px: { xs: 2, md: 4 }, py: 1.25,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5,
      }}>
        <Button size="small" startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} variant="outlined"
          sx={{ borderColor: ACCENT, color: ACCENT, '&:hover': { borderColor: ACCENT, bgcolor: 'rgba(107,0,0,0.04)' } }}>
          Back to Portfolio
        </Button>
        <Button
          variant="contained"
          startIcon={downloading ? <CircularProgress size={16} sx={{ color: 'white' }} /> : <DownloadIcon />}
          onClick={handleDownload}
          disabled={downloading}
          sx={{ bgcolor: ACCENT, '&:hover': { bgcolor: '#4D0000' }, fontWeight: 700 }}
        >
          {downloading ? 'Generating PDF…' : 'Download PDF'}
        </Button>
      </Box>

      {/* ── Main content ── */}
      <Box id="pdf-content" sx={{ maxWidth: 860, mx: 'auto', px: { xs: 3, md: 7 }, py: 5 }}>

        {/* ════ DOCUMENT HEADER ════ */}
        <Box sx={{ mb: 3.5, pb: 2.5, borderBottom: '1px solid #e0e0e0' }}>
          <Typography sx={{ fontWeight: 900, fontSize: { xs: '1.3rem', md: '1.6rem' }, letterSpacing: '-0.01em', color: '#111', lineHeight: 1 }}>
            IT22596802 LAXSHIKA SIVALINGAM
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', mt: 0.6 }}>
            SLIIT &nbsp;•&nbsp; IT22596802 &nbsp;•&nbsp; IT4070 – Preparing for the Professional World
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem' }}>
            {dateStr}
          </Typography>

          {/* Git repo + run commands */}
          <Box sx={{
            mt: 1.5, p: 1.75, borderRadius: 1.5,
            bgcolor: '#f5f5f5', border: '1px solid #e0e0e0',
          }}>
            <Typography sx={{ fontWeight: 800, fontSize: '0.75rem', color: '#555', textTransform: 'uppercase', letterSpacing: 1.5, mb: 0.75 }}>
              Portfolio GitHub Repository &amp; Run Commands
            </Typography>
            <Typography sx={{ fontSize: '0.83rem', color: ACCENT, fontWeight: 700, mb: 0.5, wordBreak: 'break-all' }}>
              {GITHUB_REPO}
            </Typography>
            <Box sx={{
              fontFamily: 'monospace', fontSize: '0.8rem', color: '#333',
              bgcolor: '#1e1e1e', color: '#d4d4d4', borderRadius: 1,
              p: 1.25, lineHeight: 2,
            }}>
              <Box component="span" sx={{ color: '#6a9955' }}># Clone &amp; run the portfolio</Box><br />
              <Box component="span" sx={{ color: '#569cd6' }}>git</Box>{' clone https://github.com/laxshi24/PPW_Portfolio.git'}<br />
              <Box component="span" sx={{ color: '#569cd6' }}>cd</Box>{' PPW_Portfolio'}<br />
              <Box component="span" sx={{ color: '#569cd6' }}>npm</Box>{' install'}<br />
              <Box component="span" sx={{ color: '#569cd6' }}>npm</Box>{' run dev'}
            </Box>
          </Box>
        </Box>

        {/* ════ SECTION 1 — ABOUT ════ */}
        <Box sx={{ mb: 5 }}>
          <Overline>About</Overline>
          <AccentHeading accentWord="impactful">
            {'Passionate about building impactful software.'}
          </AccentHeading>

          <Typography sx={{ lineHeight: 1.85, color: 'text.secondary', fontSize: '0.97rem', mb: 1.5 }}>
            I am an enthusiastic IT undergraduate at Sri Lanka Institute of Information Technology (SLIIT),
            pursuing a BSc in Information Technology (Special). I am passionate about full-stack and mobile
            development, and I love creating applications that solve real-world problems using modern technologies.
          </Typography>
          <Typography sx={{ lineHeight: 1.85, color: 'text.secondary', fontSize: '0.97rem' }}>
            I completed a Software Engineer Intern role at{' '}
            <Box component="span" sx={{ fontWeight: 700, color: '#111' }}>Gamage Recruiters (PVT) LTD</Box>{' '}
            from March 2025 to September 2025, where I gained hands-on experience building real-world software
            products. I approach every project with curiosity, dedication, and a commitment to writing clean,
            efficient code.
          </Typography>
        </Box>

        <Divider sx={{ mb: 5 }} />

        {/* ════ SECTION 2 — REFLECTIVE JOURNAL ════ */}
        <Box sx={{ pageBreakBefore: 'always', mb: 5 }}>
          <Overline>Journal</Overline>
          <AccentHeading accentWord="Journal">Reflective Journal</AccentHeading>

          <Typography sx={{ lineHeight: 1.85, color: 'text.secondary', fontSize: '0.97rem', mb: 3 }}>
            The Preparing for the Professional World module helped me understand that professional success depends
            not only on technical knowledge but also on communication, behavior, confidence, and workplace readiness.
            Through this module, I learned many practical skills that are important for my future career and personal
            growth. Each topic helped me reflect on how I can improve myself as a student and as a future professional.
          </Typography>

          <Stack spacing={1.25}>
            {reflections.map((r) => (
              <Box key={r.count} sx={{
                border: '1px solid rgba(0,0,0,0.1)', borderRadius: 1.5,
                p: 2.25, pageBreakInside: 'avoid', breakInside: 'avoid',
              }}>
                <Typography sx={{ fontWeight: 700, mb: 0.6, fontSize: '0.95rem', color: '#111' }}>
                  {r.count}. {r.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.9rem' }}>
                  {r.content}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Box sx={{
            border: '1px solid rgba(0,0,0,0.1)', borderRadius: 1.5,
            p: 2.25, mt: 1.5, pageBreakInside: 'avoid', breakInside: 'avoid',
          }}>
            <Typography sx={{ fontWeight: 700, mb: 0.75, fontSize: '0.95rem', color: '#111' }}>
              Overall Reflection
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.9rem' }}>
              {overallReflection}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 5 }} />

        {/* ════ SECTION 3 — CAREER DEVELOPMENT PLAN ════ */}
        <Box sx={{ pageBreakBefore: 'always', mb: 5 }}>
          <Overline>Career</Overline>
          <AccentHeading accentWord="Plan">Career Development Plan</AccentHeading>

          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', mb: 3.5 }}>
            <Typography sx={{ lineHeight: 1.85, color: 'text.secondary', fontSize: '0.97rem' }}>
              {careerIntro}
            </Typography>
          </Paper>

          <Stack spacing={2} sx={{ mb: 3.5 }}>
            {careerGoals.map((g) => (
              <Paper key={g.period} variant="outlined" sx={{
                p: 2.5, borderRadius: 2, borderColor: '#e0e0e0',
                pageBreakInside: 'avoid', breakInside: 'avoid',
              }}>
                <Typography sx={{
                  fontWeight: 700, letterSpacing: 2, fontSize: '0.68rem',
                  color: 'text.secondary', textTransform: 'uppercase', display: 'block', mb: 0.5,
                }}>
                  {g.period}
                </Typography>
                <Typography sx={{ fontWeight: 900, mb: 1.25, fontSize: '1rem', color: '#111' }}>
                  {g.title}
                </Typography>
                {g.content.split(/\n\n+/).map((p, i) => (
                  <Typography key={i} sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.93rem', mb: 0.5 }}>
                    {p}
                  </Typography>
                ))}
              </Paper>
            ))}
          </Stack>

          <Typography sx={{ fontWeight: 900, mb: 0.75, fontSize: '1.05rem', color: '#111' }}>
            Career Roadmap
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', mb: 1.75, lineHeight: 1.7 }}>
            This roadmap summarizes my goals, the skills I plan to develop, and the actions I will take during each time period.
          </Typography>

          <Box sx={{ overflowX: 'auto', mb: 3.5, pageBreakInside: 'avoid', breakInside: 'avoid' }}>
            <Table size="small" sx={{ borderCollapse: 'collapse', width: '100%' }}>
              <TableHead>
                <TableRow>
                  {['Time Period', 'Career Goal', 'Skills to Improve', 'Actions', 'Expected Outcome'].map(h => (
                    <TableCell key={h} sx={{
                      fontWeight: 900, fontSize: '0.8rem', py: 1.25, px: 1.5,
                      border: '1px solid #e0e0e0', bgcolor: '#f5f5f5', color: '#111',
                    }}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {roadmap.map((row) => (
                  <TableRow key={row.timePeriod} sx={{ verticalAlign: 'top' }}>
                    <TableCell sx={{ fontWeight: 800, fontSize: '0.85rem', py: 1.5, px: 1.5, border: '1px solid #e0e0e0', whiteSpace: 'nowrap' }}>{row.timePeriod}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.83rem', lineHeight: 1.65, py: 1.5, px: 1.5, border: '1px solid #e0e0e0' }}>{row.careerGoal}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.83rem', lineHeight: 1.65, py: 1.5, px: 1.5, border: '1px solid #e0e0e0' }}>{row.skills}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.83rem', lineHeight: 1.65, py: 1.5, px: 1.5, border: '1px solid #e0e0e0' }}>{row.actions}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.83rem', lineHeight: 1.65, py: 1.5, px: 1.5, border: '1px solid #e0e0e0' }}>{row.outcome}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Paper elevation={0} sx={{
            p: 2.5, borderRadius: 2,
            border: `2px solid ${ACCENT}`,
            pageBreakInside: 'avoid', breakInside: 'avoid',
          }}>
            <Typography sx={{ fontWeight: 900, mb: 1, fontSize: '1rem', color: '#111' }}>
              Action Plan
            </Typography>
            <Divider sx={{ mb: 1.5 }} />
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '0.97rem' }}>
              {actionPlan}
            </Typography>
          </Paper>
        </Box>

        {/* ════ SECTION 4 — CURRICULUM VITAE ════ */}
        <Box sx={{ pageBreakBefore: 'always', mb: 5 }}>
          <Overline>CV</Overline>
          <AccentHeading accentWord="Vitae">Curriculum Vitae</AccentHeading>

          {/* Contact card */}
          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', mb: 2.5 }}>
            <Typography sx={{ fontWeight: 900, fontSize: '1.1rem', mb: 1, color: '#111' }}>
              Laxshika Sivalingam
            </Typography>
            <Stack spacing={0.4}>
              {[
                { label: 'Phone', value: '+94 76 289 5836' },
                { label: 'Email', value: 'laxshisiva@gmail.com' },
                { label: 'LinkedIn', value: 'linkedin.com/in/laxshika' },
                { label: 'GitHub', value: 'github.com/laxshi24' },
              ].map(({ label, value }) => (
                <Typography key={label} sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
                  <Box component="span" sx={{ fontWeight: 700, color: '#111', mr: 0.75 }}>{label}:</Box>
                  {value}
                </Typography>
              ))}
            </Stack>
          </Paper>

          {/* Profile */}
          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', mb: 2.5, pageBreakInside: 'avoid', breakInside: 'avoid' }}>
            <Typography sx={{ fontWeight: 800, letterSpacing: 1.5, fontSize: '0.7rem', color: 'text.secondary', textTransform: 'uppercase', display: 'block', mb: 1 }}>
              Profile
            </Typography>
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '0.93rem' }}>
              Enthusiastic IT undergraduate at SLIIT with hands-on experience in full-stack and mobile development.
              Skilled in building web and mobile applications using React, Node.js, Flutter, and modern technologies.
              Passionate about writing clean, efficient code and delivering software solutions that solve real-world
              problems. Completed a 6-month Software Engineer Internship at Gamage Recruiters (PVT) LTD.
            </Typography>
          </Paper>

          {/* Education */}
          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', mb: 2.5, pageBreakInside: 'avoid', breakInside: 'avoid' }}>
            <Typography sx={{ fontWeight: 800, letterSpacing: 1.5, fontSize: '0.7rem', color: 'text.secondary', textTransform: 'uppercase', display: 'block', mb: 1.5 }}>
              Education
            </Typography>
            {cvEducation.map((e, i) => (
              <Box key={e.degree}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#111' }}>{e.degree}</Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.86rem' }}>{e.institution}</Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', fontWeight: 700, fontSize: '0.86rem', whiteSpace: 'nowrap' }}>
                    {e.period}
                  </Typography>
                </Box>
                {i < cvEducation.length - 1 && <Divider sx={{ my: 1.25 }} />}
              </Box>
            ))}
          </Paper>

          {/* Experience */}
          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', mb: 2.5, pageBreakInside: 'avoid', breakInside: 'avoid' }}>
            <Typography sx={{ fontWeight: 800, letterSpacing: 1.5, fontSize: '0.7rem', color: 'text.secondary', textTransform: 'uppercase', display: 'block', mb: 1.5 }}>
              Experience
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', mb: 0.5 }}>
              <Box>
                <Typography sx={{ fontWeight: 900, fontSize: '0.95rem', color: '#111' }}>Software Engineer Intern</Typography>
                <Typography sx={{ color: ACCENT, fontWeight: 700, fontSize: '0.88rem' }}>Gamage Recruiters (PVT) LTD</Typography>
              </Box>
              <Typography sx={{ color: 'text.secondary', fontWeight: 700, fontSize: '0.86rem', whiteSpace: 'nowrap' }}>
                March 2025 – September 2025
              </Typography>
            </Box>
            <Box component="ul" sx={{ m: 0, pl: 2.5, mt: 1 }}>
              {cvResponsibilities.map(r => (
                <Box component="li" key={r} sx={{ mb: 0.5 }}>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.89rem', lineHeight: 1.75 }}>{r}</Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Skills */}
          <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', pageBreakInside: 'avoid', breakInside: 'avoid' }}>
            <Typography sx={{ fontWeight: 800, letterSpacing: 1.5, fontSize: '0.7rem', color: 'text.secondary', textTransform: 'uppercase', display: 'block', mb: 1.5 }}>
              Expertise (Skills &amp; Tools)
            </Typography>
            <Stack spacing={0.75}>
              {cvSkills.map(s => (
                <Typography key={s.group} sx={{ fontSize: '0.93rem', lineHeight: 1.75 }}>
                  <Box component="span" sx={{ fontWeight: 900, color: '#111', mr: 0.75 }}>{s.group}:</Box>
                  <Box component="span" sx={{ color: 'text.secondary' }}>{s.items}</Box>
                </Typography>
              ))}
            </Stack>
          </Paper>
        </Box>

        <Divider sx={{ mb: 5 }} />

        {/* ════ SECTION 5 — CERTIFICATES ════ */}
        <Box sx={{ pageBreakBefore: 'always', mb: 4 }}>
          <Overline>Certificates</Overline>
          <AccentHeading accentWord="Development">Certificate of Skill Development</AccentHeading>

          <Typography sx={{ lineHeight: 1.85, color: 'text.secondary', fontSize: '0.97rem', mb: 3.5 }}>
            This section highlights a selected certificate that best represents my recent skill development in relation
            to my career goals, along with other supporting certifications completed to strengthen my technical and
            soft skills.
          </Typography>

          {/* Featured certificate */}
          <Paper variant="outlined" sx={{
            p: 2.5, borderRadius: 2, borderColor: '#e0e0e0', mb: 3.5,
            pageBreakInside: 'avoid', breakInside: 'avoid',
          }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2.5 }}>
              <Box
                component="img"
                src={promptDesignBadge}
                alt="Prompt Design in Vertex AI Badge"
                sx={{
                  width: 260, height: 260, objectFit: 'contain',
                  borderRadius: 2, border: '1px solid #e0e0e0', bgcolor: '#fafafa', p: 1,
                }}
              />
            </Box>

            <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', color: '#111', mb: 0.4 }}>
              Prompt Design in Vertex AI
            </Typography>
            <Typography sx={{ fontSize: '0.9rem', mb: 0.25 }}>
              <Box component="span" sx={{ fontWeight: 700 }}>Issuer:</Box>{' '}
              <Box component="span" sx={{ color: '#4285F4', fontWeight: 700 }}>Google Cloud</Box>
            </Typography>
            <Typography sx={{ fontSize: '0.9rem', mb: 0.25 }}>
              <Box component="span" sx={{ fontWeight: 700 }}>Badge:</Box>{' '}
              <Box component="span" sx={{ color: '#34A853', fontWeight: 700 }}>Skill Badge · Introductory</Box>
            </Typography>

            <Divider sx={{ my: 1.75 }} />

            <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '0.93rem', mb: 1.5 }}>
              This Google Cloud Skill Badge certifies proficiency in prompt design and engineering for Vertex AI,
              covering generative AI concepts, effective prompting strategies, and responsible AI practices.
              It validates hands-on experience with Google Cloud's AI and ML tools and demonstrates commitment
              to developing technical skills relevant to the modern IT industry.
            </Typography>

            <Typography sx={{ fontWeight: 800, fontSize: '0.88rem', color: '#111', mb: 0.4 }}>
              Skills Improved
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>
              Prompt Engineering • Generative AI • Vertex AI • Responsible AI • Google Cloud ML Tools
            </Typography>
          </Paper>

          {/* Other Certificates */}
          <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', color: '#111', mb: 0.75 }}>
            Other Certificates
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', mb: 2.5, lineHeight: 1.7 }}>
            In addition to my featured certification, I have completed several other courses that helped me improve
            my technical knowledge and practical understanding of development and design.
          </Typography>

          <Stack spacing={2.5}>
            {otherCerts.map((cert) => (
              <Paper
                key={cert.title}
                variant="outlined"
                className="cert-card-block"
                sx={{
                  borderRadius: 2, borderColor: '#e0e0e0', overflow: 'hidden',
                  pageBreakInside: 'avoid', breakInside: 'avoid',
                }}
              >
                <CertCanvas src={cert.pdf} fixRotation={cert.fixRotation || 0} />

                {/* Info below */}
                <Box sx={{ p: 1.5 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.88rem', color: '#111', lineHeight: 1.3, mb: 0.3 }}>
                    {cert.title}
                  </Typography>
                  <Typography sx={{ color: ACCENT, fontWeight: 700, fontSize: '0.78rem', mb: 0.2 }}>
                    {cert.issuer}
                  </Typography>
                  {cert.date && (
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                      {cert.date}
                    </Typography>
                  )}
                </Box>
              </Paper>
            ))}
          </Stack>
        </Box>

      </Box>
    </Box>
  );
};

export default PrintView;
