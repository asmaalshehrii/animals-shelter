import React from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaHeart, FaEye, FaStar, FaUsers, FaPaw, FaCalendarAlt } from 'react-icons/fa';

const AboutContainer = styled.div`
  margin-top: 70px;
  padding: 80px 0;
`;

const AboutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const AboutHeader = styled.div`
  text-align: center;
  margin-bottom: 80px;
`;

const AboutTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const AboutSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textLight};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 60px;
  margin-bottom: 80px;
`;

const AboutCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: ${props => props.theme.shadows.md};
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  svg {
    font-size: 3rem;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 24px;
  }
  
  h2 {
    font-size: 1.75rem;
    font-weight: 600;
    margin-bottom: 16px;
    color: ${props => props.theme.colors.text};
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    line-height: 1.6;
    font-size: 1.1rem;
  }
`;

const StatsSection = styled.section`
  background: ${props => props.theme.colors.backgroundLight};
  padding: 80px 0;
  margin: 80px 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 30px 20px;
  background: white;
  border-radius: 12px;
  box-shadow: ${props => props.theme.shadows.md};
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  svg {
    font-size: 3rem;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 20px;
  }
  
  h3 {
    font-size: 2.5rem;
    font-weight: 700;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 8px;
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    font-weight: 500;
  }
`;

const TeamSection = styled.section`
  padding: 80px 0;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
`;

const TeamCard = styled.div`
  text-align: center;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: ${props => props.theme.shadows.md};
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  .avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: ${props => props.theme.colors.primary};
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    color: white;
  }
  
  h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 8px;
    color: ${props => props.theme.colors.text};
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    font-weight: 500;
  }
`;

const About = () => {
  const { t } = useTranslation();

  const aboutCards = [
    {
      icon: FaHeart,
      title: t('about.mission'),
      content: t('about.missionText')
    },
    {
      icon: FaEye,
      title: t('about.vision'),
      content: t('about.visionText')
    },
    {
      icon: FaStar,
      title: t('about.values'),
      content: t('about.valuesText')
    }
  ];

  const stats = [
    { icon: FaHeart, number: '500+', label: t('about.stats.animalsRescued') },
    { icon: FaUsers, number: '300+', label: t('about.stats.successfulAdoptions') },
    { icon: FaPaw, number: '50+', label: t('about.stats.volunteers') },
    { icon: FaCalendarAlt, number: '10+', label: t('about.stats.yearsServing') }
  ];

  const team = [
    { name: 'Sarah Johnson', role: 'Director', emoji: '👩‍💼' },
    { name: 'Mike Chen', role: 'Veterinarian', emoji: '👨‍⚕️' },
    { name: 'Emma Davis', role: 'Adoption Coordinator', emoji: '👩‍💻' },
    { name: 'Ahmed Hassan', role: 'Volunteer Manager', emoji: '👨‍🔧' }
  ];

  return (
    <AboutContainer>
      <AboutContent>
        <AboutHeader>
          <AboutTitle>{t('about.title')}</AboutTitle>
          <AboutSubtitle>
            We are dedicated to providing a safe haven for animals in need and finding them loving forever homes.
          </AboutSubtitle>
        </AboutHeader>

        <AboutGrid>
          {aboutCards.map((card, index) => (
            <AboutCard key={index}>
              <card.icon />
              <h2>{card.title}</h2>
              <p>{card.content}</p>
            </AboutCard>
          ))}
        </AboutGrid>

        <StatsSection>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatCard key={index}>
                <stat.icon />
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </StatCard>
            ))}
          </StatsGrid>
        </StatsSection>

        <TeamSection>
          <AboutHeader>
            <AboutTitle>Our Team</AboutTitle>
            <AboutSubtitle>
              Meet the dedicated people who make our mission possible
            </AboutSubtitle>
          </AboutHeader>
          
          <TeamGrid>
            {team.map((member, index) => (
              <TeamCard key={index}>
                <div className="avatar">{member.emoji}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </TeamCard>
            ))}
          </TeamGrid>
        </TeamSection>
      </AboutContent>
    </AboutContainer>
  );
};

export default About;
