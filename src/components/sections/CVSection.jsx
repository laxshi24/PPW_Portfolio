import React from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  Stack,
  Link,
  Divider,
  Chip,
  Grid,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import { FaBehance } from 'react-icons/fa';
import SectionHeader from '../common/SectionHeader';
import ResumePDF from '../../assets/Pavathanya Manoharan.pdf';
import ProjectCard from '../projects/ProjectCard';

import TrendyAppImg from '../../assets/Project/Trendy app.jpg';
import TravelImg from '../../assets/Project/Travel.jpg';
import TeamInnovationImg from '../../assets/Project/Team innovation.jpg';
import RedesignImg from '../../assets/Project/Redesign.jpg';
import IvfImg from '../../assets/Project/IVF.jpg';
import HaleChinamonImg from '../../assets/Project/Hale chinamon.jpg';
import HaleNatureImg from '../../assets/Project/Hale Nature.jpg';

const cvData = {
  fullName: 'Pavathanya Manoharan',
  email: 'pavathanyamanoharan@gmail.com',
  phone: '+94 76 455 1437',
  linkedInUrl: 'https://www.linkedin.com/in/pavathanyamanoharan',
  portfolioUrl: 'https://www.behance.net/pavathamanohar1',
  location: 'Jaffna, Sri Lanka',
  profileSummary:
    'Creative and detail-oriented UI/UX Designer with a strong interest in designing user-friendly and visually engaging digital experiences. Skilled in wireframing, prototyping, interface design, and problem solving. Passionate about combining creativity and functionality to create meaningful design solutions.',
  education: [
    {
      institute: 'Sri Lanka Institute of Information Technology',
      qualification: 'BSc (Hons) in Information Technology (Specializing in Information Technology)',
      period: '2022 – Present',
    },
    {
      institute: "Methodist Girls' High School",
      qualification: 'Stream: Combined Mathematics (Physical Science)',
      period: '2013 – 2021',
    },
  ],
  expertise: [
    {
      group: 'UI',
      items: [
        'Visual Design',
        'Typography',
        'Color Theory',
        'Layout & Grid',
        'Responsive Design',
        'Design Systems',
      ],
    },
    {
      group: 'UX',
      items: [
        'User Research',
        'Personas',
        'User Journeys',
        'Wireframing',
        'Prototyping',
        'Usability Testing',
      ],
    },
    {
      group: 'Tools',
      items: ['Figma', 'Canva', 'Adobe XD', 'Miro', 'Notion', 'AI Design Tools'],
    },
  ],
  experience: [
    {
      title: 'Associate UI/UX Designer',
      company: 'Infinotech',
      dates: 'July 2024 – July 2025',
      bullets: [
        'Designed user-centered web and admin interfaces, reducing development time by 60%, improving usability by 30%, and increasing engagement through data-driven UI decisions and usability testing.',
      ],
    },
    {
      title: 'UI/UX Designer',
      company: 'Freelance UI/UX Projects',
      dates: 'Ongoing',
      bullets: [
        'Delivered wireframes and UI designs for web, mobile, and dashboard projects across multiple industries, focusing on clear user flows and intuitive design.',
      ],
    },
  ],
  projects: [
    {
      title: 'Trendy App',
      description: 'A modern app UI focused on clean visuals and intuitive flows.',
      tags: ['UI Design', 'Mobile', 'Prototype'],
      image: TrendyAppImg,
      caseStudyUrl: 'https://www.behance.net/gallery/223016521/Trendy',
    },
    {
      title: 'Travel',
      description: 'A travel experience design with clear information hierarchy.',
      tags: ['UX', 'Mobile', 'Wireframing'],
      image: TravelImg,
      caseStudyUrl: 'https://www.behance.net/gallery/220968797/Trezzert',
    },
    {
      title: 'Team Innovation',
      description: 'A responsive website layout designed for clarity and impact.',
      tags: ['Web', 'UI', 'Responsive'],
      image: TeamInnovationImg,
      caseStudyUrl: 'https://www.behance.net/gallery/220969353/Team-Innovation',
    },
    {
      title: 'Redesign',
      description: 'A redesign case study to improve usability and accessibility.',
      tags: ['Case Study', 'UX', 'UI'],
      image: RedesignImg,
      caseStudyUrl: 'https://www.behance.net/gallery/235437687/redesigned-Agandau-House',
    },
    {
      title: 'IVF',
      description: 'Healthcare interface concepts with friendly, readable layouts.',
      tags: ['Healthcare', 'UI', 'Accessibility'],
      image: IvfImg,
      caseStudyUrl: 'https://www.behance.net/gallery/223154149/IVF-Medical',
    },
    {
      title: 'Hale Chinamon',
      description: 'E-commerce UI emphasizing product clarity and trust signals.',
      tags: ['E-commerce', 'UI', 'Branding'],
      image: HaleChinamonImg,
      caseStudyUrl: 'https://www.behance.net/gallery/220969901/Hale-Cinnomon',
    },
    {
      title: 'Hale Nature',
      description: 'A clean, nature-inspired UI concept focused on clarity and visual balance.',
      tags: ['UI', 'Concept', 'Case Study'],
      image: HaleNatureImg,
      caseStudyUrl: 'https://www.behance.net/gallery/220968329/Hale-Nature',
    },
  ],
};

const SectionCard = ({ title, children, printMode = false }) => (
  <Paper
    elevation={0}
    variant="outlined"
    sx={{
      p: { xs: 2.25, md: 2.75 },
      borderRadius: 3,
      borderColor: 'divider',
      pageBreakInside: 'avoid',
      breakInside: 'avoid',
      boxShadow: 'none',
      bgcolor: printMode ? 'transparent' : 'background.paper',
    }}
  >
    <Typography
      variant="overline"
      sx={{
        letterSpacing: 1.8,
        fontWeight: 800,
        color: 'text.secondary',
        display: 'block',
        mb: 1,
      }}
    >
      {title}
    </Typography>
    {children}
  </Paper>
);

const CVSection = ({ printMode = false }) => {
  const theme = useTheme();
  const accent = theme.palette.action.active;

  const contactItems = [
    {
      value: cvData.phone,
      href: `tel:${cvData.phone.replace(/\s+/g, '')}`,
      icon: <CallRoundedIcon fontSize="small" />,
    },
    {
      value: cvData.email,
      href: `mailto:${cvData.email}`,
      icon: <MailRoundedIcon fontSize="small" />,
    },
    {
      value: cvData.portfolioUrl,
      href: cvData.portfolioUrl,
      icon: <FaBehance size={18} />,
    },
    {
      value: cvData.location,
      icon: <LocationOnRoundedIcon fontSize="small" />,
    },
  ];

  return (
    <Paper elevation={0} sx={{ py: printMode ? 0 : 8, bgcolor: printMode ? 'transparent' : undefined }}>
      <Container maxWidth={printMode ? false : 'lg'} disableGutters={printMode}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            mb: printMode ? 3 : { xs: 4, md: 5 },
          }}
        >
          <SectionHeader kicker="CV" title="Curriculum Vitae" accent={accent} gutterBottom={false} sx={{ mb: 0 }} />
          {!printMode && (
            <Button variant="outlined" href={ResumePDF} download="Pavathanya_Manoharan_Resume.pdf">
              Resume
            </Button>
          )}
        </Box>

        <Paper
          elevation={0}
          variant="outlined"
          sx={{
            p: { xs: 2.25, md: 3 },
            borderRadius: 3,
            borderColor: 'divider',
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
            mb: { xs: 2.5, md: 3 },
          }}
        >
          <Typography
            variant={printMode ? 'h5' : 'h4'}
            sx={{ fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1 }}
          >
            {cvData.fullName}
          </Typography>

          <Box sx={{ mt: 2, display: 'grid', gap: 1.2 }}>
            {contactItems.map((item) => (
              <Box key={item.value} sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: alpha(accent, 0.12),
                    color: accent,
                    flexShrink: 0,
                  }}
                  aria-hidden
                >
                  {item.icon}
                </Box>
                {item.href ? (
                  <Link
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    underline="hover"
                    sx={{
                      color: 'text.secondary',
                      fontWeight: 700,
                      lineHeight: 1.35,
                      wordBreak: 'break-word',
                    }}
                  >
                    {item.value}
                  </Link>
                ) : (
                  <Typography sx={{ color: 'text.secondary', fontWeight: 700, lineHeight: 1.35 }}>
                    {item.value}
                  </Typography>
                )}
              </Box>
            ))}
          </Box>
        </Paper>

        <Stack spacing={{ xs: 2, md: 2.5 }}>
          <SectionCard title="Profile" printMode={printMode}>
            <Typography variant="body1" lineHeight={1.85} sx={{ color: 'text.secondary' }}>
              {cvData.profileSummary}
            </Typography>
          </SectionCard>

          <SectionCard title="Education" printMode={printMode}>
            {cvData.education.map((edu, idx) => (
              <Box key={`${edu.institute}-${edu.period}`} sx={{ mb: idx === cvData.education.length - 1 ? 0 : 1.75 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 1.5,
                    flexDirection: { xs: 'column', sm: 'row' },
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 900, lineHeight: 1.3, mb: 0.25 }}>
                      {edu.institute}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {edu.qualification}
                    </Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {edu.period}
                  </Typography>
                </Box>
                {idx !== cvData.education.length - 1 ? <Divider sx={{ mt: 1.5 }} /> : null}
              </Box>
            ))}
          </SectionCard>

          <SectionCard title="Expertise (Skills & Tools)" printMode={printMode}>
            {printMode ? (
              <Stack spacing={0.75}>
                {cvData.expertise.map((group) => (
                  <Typography key={group.group} sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    <Box component="span" sx={{ fontWeight: 900, color: 'text.primary' }}>
                      {group.group}:
                    </Box>{' '}
                    {group.items.join(', ')}
                  </Typography>
                ))}
              </Stack>
            ) : (
              <Stack spacing={1.5}>
                {cvData.expertise.map((group) => (
                  <Box key={group.group}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, mb: 1 }}>
                      {group.group}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {group.items.map((item) => (
                        <Chip
                          key={`${group.group}-${item}`}
                          label={item}
                          variant="outlined"
                          size="small"
                          sx={{ borderRadius: 2, fontWeight: 600 }}
                        />
                      ))}
                    </Box>
                  </Box>
                ))}
              </Stack>
            )}
          </SectionCard>

          <SectionCard title="Experience" printMode={printMode}>
            {cvData.experience.map((job, idx) => (
              <Box key={`${job.company}-${job.title}-${job.dates}`} sx={{ mb: idx === cvData.experience.length - 1 ? 0 : 1.75 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 1.5,
                    flexDirection: { xs: 'column', sm: 'row' },
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 900, lineHeight: 1.3 }}>
                      {job.title}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {job.company}
                    </Typography>
                  </Box>
                  <Typography sx={{ color: 'text.secondary', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {job.dates}
                  </Typography>
                </Box>

                <List dense sx={{ m: 0, py: 0.25 }}>
                  {job.bullets.map((item) => (
                    <ListItem key={item} sx={{ py: 0.25, px: 0 }}>
                      <ListItemText
                        primary={`• ${item}`}
                        primaryTypographyProps={{ sx: { color: 'text.secondary', lineHeight: 1.7 } }}
                      />
                    </ListItem>
                  ))}
                </List>

                {idx !== cvData.experience.length - 1 ? <Divider sx={{ mt: 1.5 }} /> : null}
              </Box>
            ))}
          </SectionCard>

          <Box id="cv-projects" sx={{ scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)' }}>
            <SectionCard title="Projects" printMode={printMode}>
              {printMode ? (
                <Stack spacing={1.25}>
                  {cvData.projects.map((project) => (
                    <Box
                      key={project.title}
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        p: 1.5,
                        breakInside: 'avoid',
                        pageBreakInside: 'avoid',
                      }}
                    >
                      <Typography sx={{ fontWeight: 900, lineHeight: 1.3 }}>{project.title}</Typography>
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 0.25 }}>
                        {project.description}
                      </Typography>
                      {project.tags?.length ? (
                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 0.5 }}>
                          <Box component="span" sx={{ fontWeight: 800, color: 'text.primary' }}>
                            Tags:
                          </Box>{' '}
                          {project.tags.join(', ')}
                        </Typography>
                      ) : null}
                      {project.caseStudyUrl ? (
                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 0.5, wordBreak: 'break-word' }}>
                          <Box component="span" sx={{ fontWeight: 800, color: 'text.primary' }}>
                            Case study:
                          </Box>{' '}
                          {project.caseStudyUrl}
                        </Typography>
                      ) : null}
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Grid container spacing={2}>
                  {cvData.projects.map((project, idx) => (
                    <Grid key={project.title} item xs={12} sm={6} md={4}>
                      <ProjectCard
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        tags={project.tags}
                        caseStudyUrl={project.caseStudyUrl}
                        compact
                        delay={idx * 0.05}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            </SectionCard>
          </Box>
        </Stack>
      </Container>
    </Paper>
  );
};

export default CVSection;
