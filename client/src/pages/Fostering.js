import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaHome, FaHeart, FaHandsHelping, FaClock, FaCheckCircle } from 'react-icons/fa';

const FosteringContainer = styled.div`
  margin-top: 70px;
  padding: 80px 0;
`;

const FosteringContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FosteringHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const FosteringTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const FosteringSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textLight};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const BenefitsSection = styled.section`
  background: ${props => props.theme.colors.backgroundLight};
  padding: 60px 0;
  margin-bottom: 60px;
  border-radius: 12px;
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
`;

const BenefitCard = styled.div`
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
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 12px;
    color: ${props => props.theme.colors.text};
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    line-height: 1.6;
  }
`;

const FormContainer = styled.div`
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: ${props => props.theme.shadows.lg};
  max-width: 800px;
  margin: 0 auto;
`;

const FormSection = styled.div`
  margin-bottom: 40px;
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 20px;
    color: ${props => props.theme.colors.primary};
    display: flex;
    align-items: center;
    gap: 12px;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
  
  &.full-width {
    grid-column: 1 / -1;
  }
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: ${props => props.theme.colors.text};
`;

const FormInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: ${props => props.theme.colors.primary};
    outline: none;
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  font-size: 16px;
  min-height: 100px;
  resize: vertical;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: ${props => props.theme.colors.primary};
    outline: none;
  }
`;

const FormSelect = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  font-size: 16px;
  background: white;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: ${props => props.theme.colors.primary};
    outline: none;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  
  input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: ${props => props.theme.colors.primary};
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 16px;
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
  
  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.primaryDark};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SuccessMessage = styled.div`
  background: ${props => props.theme.colors.success};
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 20px;
  font-weight: 500;
`;

const Fostering = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      address: '',
      age: '',
      occupation: ''
    },
    experience: {
      description: '',
      livingSituation: '',
      hasOtherPets: false,
      hasChildren: false,
      yardAccess: false
    },
    fostering: {
      expectedDuration: '',
      specialInstructions: ''
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setShowSuccess(true);
      setTimeout(() => {
        setFormData({
          personalInfo: { name: '', email: '', phone: '', address: '', age: '', occupation: '' },
          experience: { description: '', livingSituation: '', hasOtherPets: false, hasChildren: false, yardAccess: false },
          fostering: { expectedDuration: '', specialInstructions: '' }
        });
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting fostering application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: FaHeart,
      title: t('fostering.benefits.saveLives'),
      description: 'Provide temporary care for animals in need and help them prepare for adoption'
    },
    {
      icon: FaHandsHelping,
      title: t('fostering.benefits.prepareAdoption'),
      description: 'Help socialize animals and prepare them for their forever homes'
    },
    {
      icon: FaClock,
      title: t('fostering.benefits.flexibleCommitment'),
      description: 'Choose your fostering duration and type of animal that fits your lifestyle'
    },
    {
      icon: FaCheckCircle,
      title: t('fostering.benefits.supportProvided'),
      description: 'Receive ongoing support, supplies, and veterinary care for your foster animal'
    }
  ];

  return (
    <FosteringContainer>
      <FosteringContent>
        <FosteringHeader>
          <FosteringTitle>{t('fostering.title')}</FosteringTitle>
          <FosteringSubtitle>{t('fostering.subtitle')}</FosteringSubtitle>
        </FosteringHeader>

        <BenefitsSection>
          <BenefitsGrid>
            {benefits.map((benefit, index) => (
              <BenefitCard key={index}>
                <benefit.icon />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </BenefitCard>
            ))}
          </BenefitsGrid>
        </BenefitsSection>

        <FormContainer>
          {showSuccess ? (
            <SuccessMessage>
              {t('fostering.form.success')}
            </SuccessMessage>
          ) : (
            <form onSubmit={handleSubmit}>
              <FormSection>
                <h3>
                  <FaHome />
                  {t('fostering.form.personalInfo')}
                </h3>
                
                <FormGrid>
                  <FormGroup>
                    <FormLabel>{t('fostering.form.name')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="personalInfo.name"
                      value={formData.personalInfo.name}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('fostering.form.email')} *</FormLabel>
                    <FormInput
                      type="email"
                      name="personalInfo.email"
                      value={formData.personalInfo.email}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('fostering.form.phone')} *</FormLabel>
                    <FormInput
                      type="tel"
                      name="personalInfo.phone"
                      value={formData.personalInfo.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('fostering.form.age')} *</FormLabel>
                    <FormInput
                      type="number"
                      name="personalInfo.age"
                      value={formData.personalInfo.age}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('fostering.form.occupation')}</FormLabel>
                    <FormInput
                      type="text"
                      name="personalInfo.occupation"
                      value={formData.personalInfo.occupation}
                      onChange={handleInputChange}
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('fostering.form.livingSituation')}</FormLabel>
                    <FormSelect
                      name="experience.livingSituation"
                      value={formData.experience.livingSituation}
                      onChange={handleInputChange}
                    >
                      <option value="">Select...</option>
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="condo">Condo</option>
                      <option value="other">Other</option>
                    </FormSelect>
                  </FormGroup>
                  
                  <FormGroup className="full-width">
                    <FormLabel>{t('fostering.form.address')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="personalInfo.address"
                      value={formData.personalInfo.address}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection>
                <h3>
                  <FaHeart />
                  {t('fostering.form.experience')}
                </h3>
                
                <FormGroup>
                  <FormLabel>{t('fostering.form.experience')}</FormLabel>
                  <FormTextarea
                    name="experience.description"
                    value={formData.experience.description}
                    onChange={handleInputChange}
                    placeholder="Tell us about your experience with animals..."
                  />
                </FormGroup>
                
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <CheckboxGroup>
                    <input
                      type="checkbox"
                      name="experience.hasOtherPets"
                      checked={formData.experience.hasOtherPets}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('fostering.form.hasOtherPets')}</FormLabel>
                  </CheckboxGroup>
                  
                  <CheckboxGroup>
                    <input
                      type="checkbox"
                      name="experience.hasChildren"
                      checked={formData.experience.hasChildren}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('fostering.form.hasChildren')}</FormLabel>
                  </CheckboxGroup>
                  
                  <CheckboxGroup>
                    <input
                      type="checkbox"
                      name="experience.yardAccess"
                      checked={formData.experience.yardAccess}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('fostering.form.yardAccess')}</FormLabel>
                  </CheckboxGroup>
                </div>
              </FormSection>

              <FormSection>
                <h3>
                  <FaClock />
                  Fostering Details
                </h3>
                
                <FormGroup>
                  <FormLabel>{t('fostering.form.expectedDuration')}</FormLabel>
                  <FormSelect
                    name="fostering.expectedDuration"
                    value={formData.fostering.expectedDuration}
                    onChange={handleInputChange}
                  >
                    <option value="">Select duration...</option>
                    <option value="1-2 weeks">1-2 weeks</option>
                    <option value="1 month">1 month</option>
                    <option value="2-3 months">2-3 months</option>
                    <option value="3+ months">3+ months</option>
                    <option value="until adoption">Until adoption</option>
                  </FormSelect>
                </FormGroup>
                
                <FormGroup>
                  <FormLabel>{t('fostering.form.specialInstructions')}</FormLabel>
                  <FormTextarea
                    name="fostering.specialInstructions"
                    value={formData.fostering.specialInstructions}
                    onChange={handleInputChange}
                    placeholder="Any special instructions, preferences, or questions you have about fostering..."
                  />
                </FormGroup>
              </FormSection>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('common.loading') : t('fostering.form.submitButton')}
              </SubmitButton>
            </form>
          )}
        </FormContainer>
      </FosteringContent>
    </FosteringContainer>
  );
};

export default Fostering;
