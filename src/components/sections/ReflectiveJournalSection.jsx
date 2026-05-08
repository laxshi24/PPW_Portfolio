import React from 'react';
import { Box, Container, Paper, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import SectionHeader from '../common/SectionHeader';

const reflections = [
  {
    count: '01',
    title: 'Introduction to PPW',
    content: 'At the beginning of this module, I understood that the professional world requires much more than academic knowledge. This lesson helped me realize the importance of soft skills, discipline, communication, and self-presentation. Before following this module, I mainly focused on technical and academic development, but now I understand that professional readiness also includes attitude, responsibility, and confidence. This learning changed my thinking by making me more aware of the qualities needed to succeed in a workplace. In my future career, this understanding will help me prepare myself not only as a skilled person but also as a professional individual.',
  },
  {
    count: '02',
    title: 'Business and Social Etiquette',
    content: 'From this topic, I learned how professional behavior and proper etiquette affect workplace relationships. I understood the importance of greetings, respectful communication, active listening, body language, and polite interaction. This topic taught me that small actions can create a strong impression. It changed my thinking because I realized that etiquette is not only about being formal, but also about showing respect and professionalism. In my future career, these skills will help me build better relationships with colleagues, clients, and supervisors.',
  },
  {
    count: '03',
    title: 'Personal Grooming',
    content: 'This lesson showed me that personal grooming is an important part of professionalism. I learned that dressing neatly, maintaining hygiene, and presenting myself appropriately can influence first impressions in interviews and workplace settings. Earlier, I thought grooming was only about appearance, but this topic helped me understand that it also reflects confidence, discipline, and respect for the professional environment. In the future, this learning will help me present myself more confidently and appropriately in formal situations.',
  },
  {
    count: '04',
    title: 'Business Communication',
    content: 'This topic helped me understand that communication in the professional world must be clear, formal, and purposeful. I learned that workplace communication is different from casual communication because it requires proper tone, structure, and clarity. This changed my thinking because I realized that communication is not only about speaking or writing, but also about making the message easy to understand and suitable for the situation. In my future career, this skill will help me communicate more effectively with teams, clients, and employers.',
  },
  {
    count: '05',
    title: 'Presentation Skills',
    content: 'From this topic, I learned that a good presentation should have a clear structure, simple slides, and a strong conclusion. I also understood that the presenter is more important than the slide design because the main message should come through confident speaking and clear explanation. This lesson changed my thinking because I used to focus mainly on making slides look attractive, but now I understand that delivery, confidence, and audience engagement matter just as much. In my future career, this will help me present ideas, explain projects, and communicate professionally.',
  },
  {
    count: '06',
    title: 'Professional Writing: Email, Memo, and Resignation Letter',
    content: 'This lesson taught me how to write professionally in workplace situations. I learned that emails, memos, and resignation letters should be formal, clear, polite, and concise. I also understood that tone is very important in professional writing because written communication creates a lasting impression. This topic changed my thinking by showing me that professional writing is not only about grammar, but also about respect, clarity, and purpose. In my future career, this knowledge will help me handle workplace communication more responsibly and professionally.',
  },
  {
    count: '07',
    title: 'Telephone Etiquette and Telephone Interviews',
    content: 'This topic taught me how to prepare for professional phone calls and telephone interviews. I learned the importance of being prepared, keeping documents ready, choosing a quiet place, speaking clearly, listening carefully, and ending the conversation politely. This changed my thinking because I realized that phone interviews also require professionalism and preparation, even if there is no face-to-face interaction. In my future career, this will help me handle virtual interviews and professional calls with greater confidence.',
  },
  {
    count: '08',
    title: 'Report Writing',
    content: 'From this topic, I learned that report writing should be structured, factual, relevant, and neutral. I understood that a good report should include only useful information and avoid unnecessary personal opinions or emotional language. This lesson changed my thinking because I realized that professional writing must support decision-making and provide clear information. In my future career, this will help me prepare organized and professional reports when presenting findings or project details.',
  },
  {
    count: '09',
    title: 'CV Preparation',
    content: 'This lesson taught me how to prepare a professional CV that is neat, clear, and well-structured. I learned that a CV should present qualifications, skills, and experience in a readable and professional way. I also understood the importance of using proper formatting and sending the CV as a PDF. This topic changed my thinking because I started to see the CV as more than just a document; it is a professional introduction to employers. In my future career, this learning will help me create stronger applications and present myself more effectively.',
  },
  {
    count: '10',
    title: 'LinkedIn and GitHub',
    content: 'This topic helped me understand the importance of creating a professional online presence. I learned that LinkedIn is useful for networking and career opportunities, while GitHub can be used to show practical work and technical ability. This changed my thinking because I realized that career development today is not limited to certificates and CVs. Employers also look at online profiles and practical evidence of skills. In my future career, this will encourage me to build a stronger professional identity online and stay more visible in the industry.',
  },
  {
    count: '11',
    title: 'Interview Skills',
    content: 'This lesson taught me how to face interviews with confidence and preparation. I learned that interview success depends on understanding my own strengths, preparing answers, maintaining body language, and speaking clearly. This topic changed my thinking because I understood that confidence is built through practice and preparation, not by chance. In my future career, this will help me perform better in interviews and present myself in a more professional way.',
  },
  {
    count: '12',
    title: 'Conducting Meetings',
    content: 'From this topic, I learned how meetings should be organized and handled professionally. I understood the importance of planning, following an agenda, respecting time, and participating in discussions effectively. This changed my thinking because I realized that meetings should have a clear purpose and should support teamwork and decision-making. In my future career, this knowledge will help me participate more actively and professionally in team discussions and workplace meetings.',
  },
  {
    count: '13',
    title: 'Negotiation and Conflict Resolution',
    content: 'This topic taught me the importance of handling disagreements in a calm and professional way. I learned that negotiation and conflict resolution require patience, listening, understanding different views, and focusing on solutions instead of emotions. This changed my thinking because I realized that conflict is not always negative if it is managed correctly. In my future career, this will help me work better in teams, solve problems more effectively, and maintain professional relationships even during challenging situations.',
  },
];

const ReflectiveJournalSection = ({ printMode = false }) => {
  const theme = useTheme();
  const accent = theme.palette.action?.active || '#FF6A00';

  if (printMode) {
    return (
      <Box component="section" sx={{ py: 0 }}>
        <Container maxWidth={false} disableGutters>
          <SectionHeader
            kicker="Journal"
            title="Reflective Journal"
            accent={accent}
            gutterBottom={false}
            sx={{ mb: 2 }}
          />

          <Typography
            variant="body1"
            paragraph
            lineHeight={1.8}
            sx={{ fontSize: '0.95rem', color: 'text.secondary', mb: 2.5 }}
          >
            The Preparing for the Professional World module helped me understand that professional success depends not only on technical knowledge but also on communication, behavior, confidence, and workplace readiness. Through this module, I learned many practical skills that are important for my future career and personal growth. Each topic helped me reflect on how I can improve myself as a student and as a future professional.
          </Typography>

          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {reflections.map((reflection) => (
              <Paper
                key={reflection.count}
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2,
                  pageBreakInside: 'avoid',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <Typography sx={{ fontWeight: 900, mb: 0.5, fontSize: '1rem' }}>
                  {reflection.count}. {reflection.title}
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', lineHeight: 1.7 }}>
                  {reflection.content}
                </Typography>
              </Paper>
            ))}
          </Box>

          <Paper
            variant="outlined"
            sx={{
              p: 2,
              borderRadius: 2,
              mt: 2,
              pageBreakInside: 'avoid',
              border: '1px solid rgba(0,0,0,0.06)',
              bgcolor: 'rgba(0,0,0,0.02)',
            }}
          >
            <Typography sx={{ fontWeight: 900, mb: 0.75, fontSize: '0.95rem' }}>
              Overall Reflection
            </Typography>
            <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', lineHeight: 1.7 }}>
              Overall, the PPW module helped me grow both personally and professionally. I learned that success in the professional world depends on communication, confidence, etiquette, writing ability, presentation skills, and the ability to work with others. This module improved my awareness of workplace expectations and made me more confident about preparing for my future career. It also encouraged me to continue improving myself not only as a student, but also as a future professional.
            </Typography>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      id="journal"
      component="section"
      sx={{
        scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
        py: { xs: 8, md: 10 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 4, md: 5 } }}>
          <SectionHeader
            kicker="Journal"
            title="Reflective Journal"
            accent={accent}
            gutterBottom={false}
          />
          <Typography
            variant="subtitle1"
            sx={{
              color: 'text.secondary',
              mt: 1.5,
              fontSize: '1rem',
            }}
          >
            My Learning Journey in Preparing for the Professional World
          </Typography>
        </Box>

        {/* Introduction */}
        <Paper
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            mb: { xs: 4, md: 6 },
            borderRadius: 4,
            border: '2px solid',
            borderColor: accent,
            bgcolor: 'rgba(255,106,0,0.02)',
          }}
        >
          <Typography
            variant="body1"
            lineHeight={1.9}
            sx={{
              fontSize: { xs: '1rem', md: '1.05rem' },
              color: 'text.secondary',
            }}
          >
            The Preparing for the Professional World module helped me understand that professional success depends not only on technical knowledge but also on communication, behavior, confidence, and workplace readiness. Through this module, I learned many practical skills that are important for my future career and personal growth. Each topic helped me reflect on how I can improve myself as a student and as a future professional.
          </Typography>
        </Paper>

        {/* Reflections Grid */}
        <Grid container spacing={{ xs: 2.5, md: 3 }} sx={{ mb: { xs: 4, md: 6 } }}>
          {reflections.map((reflection, idx) => (
            <Grid item xs={12} key={reflection.count}>
              <Paper
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3, md: 3.5 },
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'rgba(0,0,0,0.08)',
                  bgcolor: 'background.paper',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all 280ms ease',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', gap: { xs: 2, md: 2.5 }, mb: 1.5 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${accent}, ${accent}dd)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'white',
                      fontWeight: 900,
                      fontSize: '1.25rem',
                    }}
                  >
                    {reflection.count}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.05rem', md: '1.2rem' },
                        color: 'text.primary',
                        lineHeight: 1.3,
                      }}
                    >
                      {reflection.title}
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body1"
                  lineHeight={1.85}
                  sx={{
                    fontSize: { xs: '0.95rem', md: '1rem' },
                    color: 'text.secondary',
                  }}
                >
                  {reflection.content}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Overall Reflection */}
        <Paper
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            borderRadius: 4,
            border: '2px solid',
            borderColor: accent,
            bgcolor: 'rgba(255,106,0,0.02)',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              fontSize: '1.1rem',
              color: 'text.primary',
              mb: 1.5,
            }}
          >
            Overall Reflection
          </Typography>
          <Typography
            variant="body1"
            lineHeight={1.9}
            sx={{
              fontSize: { xs: '1rem', md: '1.05rem' },
              color: 'text.secondary',
            }}
          >
            Overall, the PPW module helped me grow both personally and professionally. I learned that success in the professional world depends on communication, confidence, etiquette, writing ability, presentation skills, and the ability to work with others. This module improved my awareness of workplace expectations and made me more confident about preparing for my future career. It also encouraged me to continue improving myself not only as a student, but also as a future professional.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default ReflectiveJournalSection;
