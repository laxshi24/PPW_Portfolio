import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Paper, Grid, Card, CardMedia, CardContent, Chip, Divider, Stack, Button } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import certificatesData from '../../data/certificates';
import SectionHeader from '../common/SectionHeader';

const STORAGE_KEY = 'ppw_certificates';
const REQUIRED_DEFAULT_IDS = [
  'greatlearning-reactjs-2024',
  'greatlearning-uiux-2024',
  'codl-webdesign-2024',
  'codl-python-2024',
  'codl-frontend-2024',
  'microsoft-uiux-2026',
];

const CertificatesSection = ({ printMode = false }) => {
  const [data, setData] = useState([]);

  const formatDate = (raw) => {
    if (!raw) return '';
    if (typeof raw !== 'string') return String(raw);
    // Accept either already-formatted dates or ISO YYYY-MM-DD.
    const iso = /^\d{4}-\d{2}-\d{2}$/;
    if (!iso.test(raw)) return raw;
    const date = new Date(`${raw}T00:00:00`);
    if (Number.isNaN(date.getTime())) return raw;
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const CertificateMedia = ({ certificate, height = 260 }) => {
    if (!certificate?.image) {
      return (
        <Box
          sx={{
            width: '100%',
            height,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'grey.100',
            borderBottom: '1px solid',
            borderColor: 'divider',
            color: 'text.secondary',
          }}
        >
          No image uploaded
        </Box>
      );
    }

    if (typeof certificate.image === 'string' && certificate.image.toLowerCase().endsWith('.pdf')) {
      return (
        <Box
          sx={{
            width: '100%',
            height,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            bgcolor: '#fafafa',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <PictureAsPdfIcon sx={{ fontSize: 56, color: '#B71C1C', opacity: 0.85 }} />
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', px: 2, fontWeight: 600 }}>
            {certificate.title}
          </Typography>
          <Button
            component="a"
            href={certificate.image}
            target="_blank"
            rel="noreferrer"
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
            sx={{ fontSize: '0.75rem', fontWeight: 700, borderColor: '#B71C1C', color: '#B71C1C', '&:hover': { borderColor: '#6B0000', color: '#6B0000' } }}
          >
            View Certificate
          </Button>
        </Box>
      );
    }

    return (
      <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'grey.50' }}>
        <CardMedia
          component="img"
          image={certificate.image}
          alt={certificate.title}
          sx={{ width: '100%', height, objectFit: 'contain', bgcolor: 'grey.50', p: 1 }}
        />
      </Box>
    );
  };

  useEffect(() => {
    // Load from localStorage when it already includes current defaults.
    // Otherwise, initialize from the file defaults.
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const hasRequiredDefaults = REQUIRED_DEFAULT_IDS.every((id) =>
          parsed.some((group) => (group.items || []).some((item) => item.id === id))
        );
        if (hasRequiredDefaults) {
          const defaultsById = new Map(
            (certificatesData || []).flatMap((g) => (g.items || []).map((it) => [it.id, it]))
          );

          const merged = (parsed || []).map((group) => ({
            ...group,
            items: (group.items || []).map((item) => {
              const def = defaultsById.get(item.id);
              if (!def) return item;

              const nextImage = def.image;
              const currentImage = item.image;
              const shouldReplaceImage =
                !currentImage ||
                (typeof currentImage === 'string' && currentImage.startsWith('/certificates/'));

              return {
                ...item,
                image: shouldReplaceImage && nextImage ? nextImage : currentImage,
              };
            }),
          }));

          setData(merged);
          return;
        }
      } catch (e) {
        // fallthrough to default
      }
    }
    setData(certificatesData);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const allCertificates = (data || []).flatMap((g) => g.items || []);
  const getById = (id) => allCertificates.find((c) => c.id === id);

  const featured = getById('microsoft-uiux-2026');
  const supportingIds = [
    'codl-frontend-2024',
    'codl-python-2024',
    'greatlearning-reactjs-2024',
    'greatlearning-uiux-2024',
    'codl-webdesign-2024',
  ];
  const supporting = supportingIds.map(getById).filter(Boolean);

  const issuerLabelFor = (certificate) => {
    if (!certificate?.id) return certificate?.issuer || '';

    if (certificate.id.startsWith('codl-')) return 'University of Moratuwa (CODL)';
    if (certificate.id.startsWith('greatlearning-')) return 'Great Learning Academy';
    return certificate.issuer || '';
  };

  const featuredSkills = [
    'UI/UX Design Fundamentals',
    'User-Centered Thinking',
    'Interface Design',
    'Design Principles',
    'Creative Problem Solving',
    'Digital Product Understanding',
  ];

  return (
    <Paper elevation={0} sx={{ py: printMode ? 0 : 7, bgcolor: printMode ? 'transparent' : undefined }}>
      <Container maxWidth={printMode ? false : 'lg'} disableGutters={printMode}>
        <Box sx={{ mb: 3 }}>
          <SectionHeader
            kicker="Certificates"
            title="Certificate of Skill Development"
            gutterBottom={false}
            sx={{ mb: 1 }}
          />
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, maxWidth: 920 }}>
            This section highlights a selected certificate that best represents my recent skill development in relation to my career goals, along with other supporting certifications completed to strengthen my technical and creative abilities.
          </Typography>
        </Box>

        {/* Featured certificate */}
        <Paper
          elevation={0}
          variant="outlined"
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
            borderColor: 'divider',
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
            mb: { xs: 2.5, md: 3 },
          }}
        >
          <Grid container>
            <Grid item xs={12} md={5}>
              <Box sx={{ height: '100%' }}>
                <CertificateMedia certificate={featured} height={printMode ? 260 : 320} />
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box sx={{ p: { xs: 2.25, md: 3 } }}>
                <Typography variant={printMode ? 'h6' : 'h5'} sx={{ fontWeight: 900, lineHeight: 1.2 }}>
                  Fundamentals of UI/UX Design
                </Typography>
                <Typography sx={{ color: 'text.secondary', mt: 0.75 }}>
                  <Box component="span" sx={{ fontWeight: 800, color: 'text.primary' }}>Issuer:</Box> Microsoft / Coursera
                </Typography>
                <Typography sx={{ color: 'text.secondary', mt: 0.25 }}>
                  <Box component="span" sx={{ fontWeight: 800, color: 'text.primary' }}>Date:</Box> Jan 21, 2026
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                  This certificate demonstrates my effort to strengthen my knowledge in UI/UX design, which supports my goal of becoming a well-rounded Software Engineer with a strong understanding of user-centered thinking. Through this course, I improved my understanding of design fundamentals, interface structure, and the importance of creating meaningful digital experiences. This learning supports my academic development and helps me build a stronger foundation for my future career in software engineering.
                </Typography>

                <Typography variant="subtitle2" sx={{ fontWeight: 900, mt: 2, mb: 1 }}>
                  Skills Improved
                </Typography>

                {printMode ? (
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    {featuredSkills.join(' • ')}
                  </Typography>
                ) : (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {featuredSkills.map((skill) => (
                      <Chip key={skill} label={skill} variant="outlined" size="small" sx={{ borderRadius: 2, fontWeight: 650 }} />
                    ))}
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Other certificates */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 900, mb: 0.75 }}>
            Other Certificates
          </Typography>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, maxWidth: 920 }}>
            In addition to my featured certification, I have completed several other courses that helped me improve my technical knowledge, creative skills, and practical understanding of design and development.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 2, md: 2.5 }}>
          {supporting.map((c) => (
            <Grid key={c.id} item xs={12} sm={6} md={4} sx={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
              <Card
                variant="outlined"
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: 'divider',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <CertificateMedia certificate={c} height={220} />
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                  <Typography sx={{ fontWeight: 800, lineHeight: 1.35 }}>{c.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {issuerLabelFor(c)}{c.date ? ` • ${formatDate(c.date)}` : ''}
                  </Typography>
                  {c.skills ? (
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', lineHeight: 1.6 }}>
                      <Box component="span" sx={{ fontWeight: 800, color: 'text.primary' }}>Skills:</Box> {c.skills}
                    </Typography>
                  ) : null}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {!featured && (
          <Stack sx={{ mt: 2.5 }}>
            <Typography sx={{ color: 'text.secondary' }}>
              Note: The featured certificate could not be found in the loaded data.
            </Typography>
          </Stack>
        )}
      </Container>
    </Paper>
  );
};

export default CertificatesSection;
