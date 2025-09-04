import React from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background: ${props => props.theme.colors.backgroundDark};
  color: ${props => props.theme.colors.white};
  padding: 60px 0 20px;
  margin-top: 80px;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 20px;
    color: ${props => props.theme.colors.white};
  }
  
  p, li {
    color: ${props => props.theme.colors.gray[300]};
    line-height: 1.6;
    margin-bottom: 8px;
  }
  
  a {
    color: ${props => props.theme.colors.gray[300]};
    transition: color 0.3s ease;
    
    &:hover {
      color: ${props => props.theme.colors.primary};
    }
  }
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  
  svg {
    color: ${props => props.theme.colors.primary};
    font-size: 1.1rem;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 20px;
  
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: ${props => props.theme.colors.gray[700]};
    border-radius: 50%;
    transition: all 0.3s ease;
    
    &:hover {
      background: ${props => props.theme.colors.primary};
      transform: translateY(-2px);
    }
    
    svg {
      font-size: 1.2rem;
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid ${props => props.theme.colors.gray[700]};
  padding-top: 20px;
  text-align: center;
  color: ${props => props.theme.colors.gray[400]};
`;

const Footer = () => {
  const { t } = useTranslation();

  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <FooterSection>
            <h3>{t('footer.contact')}</h3>
            <ContactInfo>
              <FaMapMarkerAlt />
              <span>{t('footer.address')}</span>
            </ContactInfo>
            <ContactInfo>
              <FaPhone />
              <span>{t('footer.phone')}</span>
            </ContactInfo>
            <ContactInfo>
              <FaEnvelope />
              <span>{t('footer.email')}</span>
            </ContactInfo>
          </FooterSection>
          
          <FooterSection>
            <h3>{t('footer.hours')}</h3>
            <p>{t('footer.weekdays')}</p>
            <p>{t('footer.weekends')}</p>
          </FooterSection>
          
          <FooterSection>
            <h3>{t('footer.social')}</h3>
            <SocialLinks>
              <a href="#" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
            </SocialLinks>
          </FooterSection>
        </FooterGrid>
        
        <FooterBottom>
          <p>{t('footer.copyright')}</p>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
