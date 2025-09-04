import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaHeart, FaUsers, FaPaw, FaCalendarAlt } from 'react-icons/fa';

const HomeContainer = styled.div`
  margin-top: 70px;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
  color: white;
  padding: 100px 0;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  margin-bottom: 40px;
  opacity: 0.9;
  line-height: 1.6;
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
`;

const StatsSection = styled.section`
  padding: 80px 0;
  background: ${props => props.theme.colors.backgroundLight};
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

const FeaturesSection = styled.section`
  padding: 80px 0;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FeatureCard = styled.div`
  text-align: center;
  padding: 40px 30px;
  border-radius: 12px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
  
  svg {
    font-size: 3rem;
    color: ${props => props.theme.colors.secondary};
    margin-bottom: 24px;
  }
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 16px;
    color: ${props => props.theme.colors.text};
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    line-height: 1.6;
    margin-bottom: 24px;
  }
`;

const CTAButton = styled(Link)`
  display: inline-block;
  padding: 12px 24px;
  background: ${props => props.theme.colors.primary};
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.theme.colors.primaryDark};
    transform: translateY(-2px);
  }
`;

const Home = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: FaHeart, number: '500+', label: t('about.stats.animalsRescued') },
    { icon: FaUsers, number: '300+', label: t('about.stats.successfulAdoptions') },
    { icon: FaPaw, number: '50+', label: t('about.stats.volunteers') },
    { icon: FaCalendarAlt, number: '10+', label: t('about.stats.yearsServing') }
  ];

  const features = [
    {
      icon: FaHeart,
      title: t('nav.adoption'),
      description: t('adoption.subtitle'),
      link: '/adoption'
    },
    {
      icon: FaUsers,
      title: t('nav.volunteer'),
      description: t('volunteer.subtitle'),
      link: '/volunteer'
    },
    {
      icon: FaPaw,
      title: t('nav.rescue'),
      description: t('rescue.subtitle'),
      link: '/rescue'
    }
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>{t('hero.title')}</HeroTitle>
          <HeroSubtitle>{t('hero.subtitle')}</HeroSubtitle>
          <HeroButtons>
            <CTAButton to="/adoption">{t('hero.adoptButton')}</CTAButton>
            <CTAButton to="/volunteer">{t('hero.volunteerButton')}</CTAButton>
          </HeroButtons>
        </HeroContent>
      </HeroSection>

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

      <FeaturesSection>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <feature.icon />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <CTAButton to={feature.link}>
                {t('common.learnMore')}
              </CTAButton>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>
    </HomeContainer>
  );
};

export default Home;
