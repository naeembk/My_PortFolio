// Material-UI Icons
import CodeIcon from '@mui/icons-material/Code';
import LanguageIcon from '@mui/icons-material/Language';
import BuildIcon from '@mui/icons-material/Build';
import DataObjectIcon from '@mui/icons-material/DataObject';
import ApiIcon from '@mui/icons-material/Api';
import SmartToyIcon from '@mui/icons-material/SmartToy';

// React Icons - Font Awesome
import {
  FaDatabase,
  FaUsers,
  // FaLightbulb,
  FaRocket,
  FaDocker,
  FaAws,
  FaGoogle,
  FaPython,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
} from 'react-icons/fa';

// React Icons - Simple Icons
import {
  SiTypescript,
  SiNextdotjs,
  // SiDjango,
  SiFastapi,
  // SiNestjs,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiMysql,
  SiTensorflow,
  SiPytorch,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiHuggingface,
  SiOpenai,
  SiApachespark,
  SiJupyter,
  SiPostman,
  SiJenkins,
} from 'react-icons/si';

// React Icons - Bootstrap Icons
import {
  BiBrain,
  BiTargetLock,
  BiGroup,
  BiTrendingUp,
  BiMessageRoundedDetail,
  BiAnalyse,
  BiData,
} from 'react-icons/bi';

const skillsData = {
  'Programming Languages': [
    { name: 'Python', icon: <FaPython />, level: 95 },
    { name: 'SQL', icon: <FaDatabase />, level: 85 },
    { name: 'JavaScript', icon: <FaJs />, level: 75 },
    { name: 'TypeScript', icon: <SiTypescript />, level: 70 },
  ],
  'Machine Learning & AI': [
    { name: 'TensorFlow', icon: <SiTensorflow />, level: 90 },
    { name: 'PyTorch', icon: <SiPytorch />, level: 85 },
    { name: 'NLP', icon: <BiBrain />, level: 85 },
    { name: 'Computer Vision', icon: <BiTargetLock />, level: 80 },
    { name: 'Generative AI', icon: <SmartToyIcon />, level: 85 },
    { name: 'OpenAI API', icon: <SiOpenai />, level: 90 },
    { name: 'Hugging Face', icon: <SiHuggingface />, level: 80 },
    { name: 'RAG Systems', icon: <SmartToyIcon />, level: 85 },
  ],
  'Data Science & Analytics': [
    { name: 'Pandas', icon: <SiPandas />, level: 90 },
    { name: 'NumPy', icon: <SiNumpy />, level: 85 },
    { name: 'Scikit-learn', icon: <SiScikitlearn />, level: 85 },
    { name: 'Apache Spark', icon: <SiApachespark />, level: 75 },
    { name: 'Hadoop', icon: <DataObjectIcon />, level: 70 },
    { name: 'Data Visualization', icon: <BiAnalyse />, level: 80 },
    { name: 'ETL Pipelines', icon: <BiData />, level: 75 },
  ],
  'Web Development': [
    { name: 'React.js', icon: <FaReact />, level: 75 },
    { name: 'Next.js', icon: <SiNextdotjs />, level: 70 },
    { name: 'Node.js', icon: <FaNodeJs />, level: 70 },
    { name: 'FastAPI', icon: <SiFastapi />, level: 80 },
    { name: 'REST APIs', icon: <ApiIcon />, level: 80 },
    { name: 'Streamlit', icon: <CodeIcon />, level: 85 },
  ],
  'Cloud & DevOps': [
    { name: 'AWS', icon: <FaAws />, level: 70 },
    { name: 'GCP', icon: <FaGoogle />, level: 65 },
    { name: 'Docker', icon: <FaDocker />, level: 70 },
    { name: 'Jenkins', icon: <SiJenkins />, level: 65 },
    { name: 'CI/CD', icon: <BuildIcon />, level: 70 },
  ],
  Databases: [
    { name: 'MySQL', icon: <SiMysql />, level: 80 },
    { name: 'PostgreSQL', icon: <SiPostgresql />, level: 75 },
    { name: 'MongoDB', icon: <SiMongodb />, level: 70 },
    { name: 'Redis', icon: <SiRedis />, level: 70 },
  ],
  'Tools & Version Control': [
    { name: 'Git & GitHub', icon: <FaGithub />, level: 85 },
    { name: 'VS Code', icon: <CodeIcon />, level: 90 },
    { name: 'Jupyter Notebooks', icon: <SiJupyter />, level: 95 },
    { name: 'Postman', icon: <SiPostman />, level: 75 },
  ],
  'Soft Skills': [
    { name: 'Leadership', icon: <FaUsers />, level: 85 },
    { name: 'Problem-solving', icon: <BiTrendingUp />, level: 90 },
    { name: 'Communication', icon: <BiMessageRoundedDetail />, level: 85 },
    { name: 'Project Management', icon: <BiGroup />, level: 80 },
    { name: 'Fast Learning', icon: <FaRocket />, level: 90 },
    { name: 'Critical Thinking', icon: <BiBrain />, level: 90 },
  ],
  Languages: [
    { name: 'English (C1)', icon: <LanguageIcon />, level: 90 },
    { name: 'Urdu (Native)', icon: <LanguageIcon />, level: 100 },
    { name: 'French (Beginner)', icon: <LanguageIcon />, level: 30 },
    { name: 'Arabic (A2)', icon: <LanguageIcon />, level: 40 },
  ],
};

export default skillsData;
