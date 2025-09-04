import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaPhone, FaMapMarkerAlt, FaExclamationTriangle } from 'react-icons/fa';

const RescueContainer = styled.div`
  margin-top: 70px;
  padding: 80px 0;
`;

const RescueContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`;

const RescueHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const RescueTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const RescueSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textLight};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FormContainer = styled.div`
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: ${props => props.theme.shadows.lg};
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
  min-height: 120px;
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

const RadioGroup = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  
  .radio-option {
    display: flex;
    align-items: center;
    gap: 8px;
    
    input[type="radio"] {
      width: 18px;
      height: 18px;
      accent-color: ${props => props.theme.colors.primary};
    }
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

const EmergencyNotice = styled.div`
  background: ${props => props.theme.colors.warning};
  color: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  gap: 12px;
  
  svg {
    font-size: 1.5rem;
  }
`;

const Rescue = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    reporter: {
      name: '',
      email: '',
      phone: ''
    },
    animal: {
      species: '',
      description: '',
      condition: '',
      approximateAge: '',
      color: '',
      size: ''
    },
    location: {
      address: '',
      city: ''
    },
    urgency: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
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
          reporter: { name: '', email: '', phone: '' },
          animal: { species: '', description: '', condition: '', approximateAge: '', color: '', size: '' },
          location: { address: '', city: '' },
          urgency: '',
          notes: ''
        });
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting rescue report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <RescueContainer>
      <RescueContent>
        <RescueHeader>
          <RescueTitle>{t('rescue.title')}</RescueTitle>
          <RescueSubtitle>{t('rescue.subtitle')}</RescueSubtitle>
        </RescueHeader>

        <EmergencyNotice>
          <FaExclamationTriangle />
          <div>
            <strong>Emergency?</strong> If this is a life-threatening emergency, please call your local emergency services immediately.
          </div>
        </EmergencyNotice>

        <FormContainer>
          {showSuccess ? (
            <SuccessMessage>
              {t('rescue.form.success')}
            </SuccessMessage>
          ) : (
            <form onSubmit={handleSubmit}>
              <FormSection>
                <h3>
                  <FaPhone />
                  {t('rescue.form.reporterInfo')}
                </h3>
                
                <FormGrid>
                  <FormGroup>
                    <FormLabel>{t('rescue.form.name')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="reporter.name"
                      value={formData.reporter.name}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('rescue.form.email')} *</FormLabel>
                    <FormInput
                      type="email"
                      name="reporter.email"
                      value={formData.reporter.email}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup className="full-width">
                    <FormLabel>{t('rescue.form.phone')} *</FormLabel>
                    <FormInput
                      type="tel"
                      name="reporter.phone"
                      value={formData.reporter.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection>
                <h3>
                  🐾
                  {t('rescue.form.animalInfo')}
                </h3>
                
                <FormGrid>
                  <FormGroup>
                    <FormLabel>{t('rescue.form.species')} *</FormLabel>
                    <FormSelect
                      name="animal.species"
                      value={formData.animal.species}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select species...</option>
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="bird">Bird</option>
                      <option value="rabbit">Rabbit</option>
                      <option value="other">Other</option>
                    </FormSelect>
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('rescue.form.condition')} *</FormLabel>
                    <FormSelect
                      name="animal.condition"
                      value={formData.animal.condition}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select condition...</option>
                      <option value="good">{t('rescue.form.conditionOptions.good')}</option>
                      <option value="injured">{t('rescue.form.conditionOptions.injured')}</option>
                      <option value="sick">{t('rescue.form.conditionOptions.sick')}</option>
                      <option value="critical">{t('rescue.form.conditionOptions.critical')}</option>
                      <option value="unknown">{t('rescue.form.conditionOptions.unknown')}</option>
                    </FormSelect>
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('rescue.form.approximateAge')}</FormLabel>
                    <FormInput
                      type="text"
                      name="animal.approximateAge"
                      value={formData.animal.approximateAge}
                      onChange={handleInputChange}
                      placeholder="e.g., 2 years, puppy, adult"
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('rescue.form.color')}</FormLabel>
                    <FormInput
                      type="text"
                      name="animal.color"
                      value={formData.animal.color}
                      onChange={handleInputChange}
                      placeholder="e.g., brown, black, white"
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('rescue.form.size')}</FormLabel>
                    <FormSelect
                      name="animal.size"
                      value={formData.animal.size}
                      onChange={handleInputChange}
                    >
                      <option value="">Select size...</option>
                      <option value="small">{t('rescue.form.sizeOptions.small')}</option>
                      <option value="medium">{t('rescue.form.sizeOptions.medium')}</option>
                      <option value="large">{t('rescue.form.sizeOptions.large')}</option>
                      <option value="unknown">{t('rescue.form.sizeOptions.unknown')}</option>
                    </FormSelect>
                  </FormGroup>
                </FormGrid>
                
                <FormGroup className="full-width">
                  <FormLabel>{t('rescue.form.description')} *</FormLabel>
                  <FormTextarea
                    name="animal.description"
                    value={formData.animal.description}
                    onChange={handleInputChange}
                    placeholder="Please provide a detailed description of the animal..."
                    required
                  />
                </FormGroup>
              </FormSection>

              <FormSection>
                <h3>
                  <FaMapMarkerAlt />
                  {t('rescue.form.location')}
                </h3>
                
                <FormGrid>
                  <FormGroup>
                    <FormLabel>{t('rescue.form.address')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="location.address"
                      value={formData.location.address}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('rescue.form.city')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="location.city"
                      value={formData.location.city}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection>
                <h3>⚠️ {t('rescue.form.urgency')}</h3>
                
                <RadioGroup>
                  <div className="radio-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="low"
                      checked={formData.urgency === 'low'}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('rescue.form.urgencyOptions.low')}</FormLabel>
                  </div>
                  
                  <div className="radio-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="medium"
                      checked={formData.urgency === 'medium'}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('rescue.form.urgencyOptions.medium')}</FormLabel>
                  </div>
                  
                  <div className="radio-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="high"
                      checked={formData.urgency === 'high'}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('rescue.form.urgencyOptions.high')}</FormLabel>
                  </div>
                  
                  <div className="radio-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="critical"
                      checked={formData.urgency === 'critical'}
                      onChange={handleInputChange}
                    />
                    <FormLabel>{t('rescue.form.urgencyOptions.critical')}</FormLabel>
                  </div>
                </RadioGroup>
              </FormSection>

              <FormSection>
                <FormGroup className="full-width">
                  <FormLabel>{t('rescue.form.notes')}</FormLabel>
                  <FormTextarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any additional information that might help our rescue team..."
                  />
                </FormGroup>
              </FormSection>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('common.loading') : t('rescue.form.submitButton')}
              </SubmitButton>
            </form>
          )}
        </FormContainer>
      </RescueContent>
    </RescueContainer>
  );
};

export default Rescue;
