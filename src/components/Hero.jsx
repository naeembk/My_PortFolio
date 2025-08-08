import {
  Box,
  Typography,
  Button,
  Stack,
  Container,
  IconButton,
  Avatar,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import FadeInItem from './FadeInItem';

const Hero = () => {
  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        height: '100vh',
        minHeight: {xs:'160vh',md:'100vh'},
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Video */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 0,
          }}
          src="/background.mp4"
        />
        {/* Video Overlay for readability */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(20,30,48,0.45) 0%, rgba(36,37,42,0.35) 100%)',
            zIndex: 1,
          }}
        />
      </Box>

      {/* Context Overlay above video, below content */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 2,
          background: 'linear-gradient(120deg, rgba(30,41,59,0.38) 0%, rgba(30,41,59,0.32) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Content (above overlays and video) */}
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 3 }}>
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={{ xs: 4, md: 6, lg: 8 }}
          alignItems={{xs:"center",lg:"flex-start"}}
          justifyContent="center"
          sx={{ minHeight: { xs: '80vh', md: '70vh' }, mt: { xs: 4, md: 8 } }}
        >
          <FadeInItem delay={0.1}>
            <Box
              sx={{
                flex: 1,
                textAlign: { xs: 'center', lg: 'left' },
                width: '100%',
              }}
            >
              <Typography variant="h5" sx={{ color: 'white', fontWeight: 600 }} gutterBottom>
                Hello, I'm
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 'bold',
                  color: 'white',
                  fontSize: {
                    xs: '2rem',
                    sm: '2.8rem',
                    md: '3.2rem',
                    lg: '3.5rem',
                  },
                  textShadow: '0 2px 16px rgba(0,0,0,0.25)',
                }}
              >
                Naeem Ullah
              </Typography>
              <Typography
                variant="h5"
                sx={{ mt: 2, mb: 3, color: 'white', opacity: 0.92, textShadow: '0 2px 8px rgba(0,0,0,0.18)' }}
              >
                Data Scientist / Machine Learning Engineer
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'white',
                  opacity: 0.92,
                  mb: 4,
                  lineHeight: 1.6,
                  maxWidth: { xs: '100%', md: '600px', lg: '800px' },
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  mx: { xs: 'auto', lg: 0 },
                  textShadow: '0 2px 8px rgba(0,0,0,0.18)',
                }}
              >
                I am a Data Scientist with a strong foundation in Python, ML/DL, NLP, and Computer Vision. 
                Experienced in deploying AI solutions for automation, detection, and decision support. 
                Skilled in TensorFlow, PyTorch, SQL, and Generative AI. Currently pursuing an MSc in 
                Data Management and AI in France.
              </Typography>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                  mb: 3,
                  justifyContent: { xs: 'center', lg: 'flex-start' },
                }}
              >
                <Button
                  variant="contained"
                  href="/Naeem_CV_Updated.pdf"
                  target="_blank"
                  download
                  size="medium"
                  sx={{ fontSize: '1rem', px: 3, py: 1.2 , backgroundColor:"#2563eb" , color:"white"}}
                >
                  Download Resume
                </Button>
                <Button
                  variant="outlined"
                  href="#contact"
                  size="medium"
                  sx={{ fontSize: '1rem', px: 3, py: 1.2  ,border:"1px solid #2563eb" , color:"#2563eb"}}
                >
                  Contact Me
                </Button>
              </Stack>
              <Stack
                direction="row"
                spacing={2}
                sx={{ justifyContent: { xs: 'center', lg: 'flex-start' } }}
              >
                <IconButton
                  href="mailto:naeemullahkhalil02@gmail.com"
                  target="_blank"
                  sx={{
                    fontSize: '1.2rem',
                    p: 1.5,
                    color: '#2563eb',
                    transition: 'box-shadow 0.3s, color 0.3s',
                    '&:hover': {
                      color: '#1d4ed8',
                      boxShadow: '0 0 12px 2px #1d4ed8AA',
                    },
                  }}
                >
                  <EmailIcon />
                </IconButton>
                <IconButton
                  href="tel:+33759479772"
                  target="_blank"
                  sx={{
                    fontSize: '1.2rem',
                    p: 1.5,
                    color: '#2563eb',
                    transition: 'box-shadow 0.3s, color 0.3s',
                    '&:hover': {
                      color: '#1d4ed8',
                      boxShadow: '0 0 12px 2px #1d4ed8AA',
                    },
                  }}
                >
                  <PhoneIcon />
                </IconButton>
                <IconButton
                  href="https://www.linkedin.com/in/naeem-ullah-5056851a3"
                  target="_blank"
                  sx={{
                    fontSize: '1.2rem',
                    p: 1.5,
                    color: '#2563eb',
                    transition: 'box-shadow 0.3s, color 0.3s',
                    '&:hover': {
                      color: '#1d4ed8',
                      boxShadow: '0 0 12px 2px #1d4ed8AA',
                    },
                  }}
                >
                  <LinkedInIcon />
                </IconButton>
                <IconButton
                  href="https://github.com/naeembk"
                  target="_blank"
                  sx={{
                    fontSize: '1.2rem',
                    p: 1.5,
                    color: '#2563eb',
                    transition: 'box-shadow 0.3s, color 0.3s',
                    '&:hover': {
                      color: '#1d4ed8',
                      boxShadow: '0 0 12px 2px #1d4ed8AA',
                    },
                  }}
                >
                  <GitHubIcon />
                </IconButton>
              </Stack>
            </Box>
          </FadeInItem>

          <FadeInItem delay={0.3}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: { xs: '280px', sm: '320px', md: '360px', lg: '420px' },
                height: { xs: '280px', sm: '320px', md: '360px', lg: '420px' },
              }}
            >
              <Avatar
                src="/profile_pic_naeem-removebg-preview.png"
                alt="Naeem Ullah"
                sx={{
                  width: '100%',
                  height: '100%',
                  border: '4px solid #2563eb',
                  boxShadow: '0 8px 32px rgba(37, 99, 235, 0.3)',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 12px 40px rgba(37, 99, 235, 0.4)',
                  },
                }}
              />
            </Box>
          </FadeInItem>
        </Stack>
      </Container>
    </Box>
  );
};

export default Hero;
