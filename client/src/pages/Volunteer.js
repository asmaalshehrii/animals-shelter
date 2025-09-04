import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaUsers, FaHeart, FaClock, FaHandsHelping, FaCheckCircle } from 'react-icons/fa';

const VolunteerContainer = styled.div`
  margin-top: 70px;
  padding: 80px 0;
`;

const VolunteerContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const VolunteerHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const VolunteerTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const VolunteerSubtitle = styled.p`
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

const CheckboxGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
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

const Volunteer = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      address: '',
      age: ''
    },
    emergencyContact: {
      name: '',
      phone: '',
      relationship: ''
    },
    availability: {
      days: [],
      timeSlots: []
    },
    interests: [],
    experience: {
      withAnimals: false,
      description: '',
      previousVolunteering: ''
    },
    skills: []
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

  const handleArrayChange = (e, arrayName, parentKey = null) => {
    const { value, checked } = e.target;
    
    setFormData(prev => {
      const target = parentKey ? prev[parentKey] : prev;
      const currentArray = target[arrayName] || [];
      
      let newArray;
      if (checked) {
        newArray = [...currentArray, value];
      } else {
        newArray = currentArray.filter(item => item !== value);
      }
      
      if (parentKey) {
        return {
          ...prev,
          [parentKey]: {
            ...prev[parentKey],
            [arrayName]: newArray
          }
        };
      } else {
        return {
          ...prev,
          [arrayName]: newArray
        };
      }
    });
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
          personalInfo: { name: '', email: '', phone: '', address: '', age: '' },
          emergencyContact: { name: '', phone: '', relationship: '' },
          availability: { days: [], timeSlots: [] },
          interests: [],
          experience: { withAnimals: false, description: '', previousVolunteering: '' },
          skills: []
        });
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting volunteer application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: FaHeart,
      title: t('volunteer.benefits.makeDifference'),
      description: 'Help save lives and make a real impact in your community'
    },
    {
      icon: FaHandsHelping,
      title: t('volunteer.benefits.learnSkills'),
      description: 'Gain valuable experience in animal care and nonprofit work'
    },
    {
      icon: FaUsers,
      title: t('volunteer.benefits.meetPeople'),
      description: 'Connect with like-minded individuals who share your passion'
    },
    {
      icon: FaClock,
      title: t('volunteer.benefits.flexibleHours'),
      description: 'Volunteer on your own schedule with flexible time commitments'
    }
  ];

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const timeSlots = ['morning', 'afternoon', 'evening'];
  const interestOptions = ['animal_care', 'cleaning', 'feeding', 'walking', 'grooming', 'admin', 'events', 'transport', 'fostering'];
  const skillOptions = ['animal_handling', 'medical_care', 'grooming', 'training', 'admin', 'events', 'photography', 'social_media', 'fundraising'];

  return (
    <VolunteerContainer>
      <VolunteerContent>
        <VolunteerHeader>
          <VolunteerTitle>{t('volunteer.title')}</VolunteerTitle>
          <VolunteerSubtitle>{t('volunteer.subtitle')}</VolunteerSubtitle>
        </VolunteerHeader>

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
              {t('volunteer.form.success')}
            </SuccessMessage>
          ) : (
            <form onSubmit={handleSubmit}>
              <FormSection>
                <h3>
                  <FaUsers />
                  {t('volunteer.form.personalInfo')}
                </h3>
                
                <FormGrid>
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.name')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="personalInfo.name"
                      value={formData.personalInfo.name}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.email')} *</FormLabel>
                    <FormInput
                      type="email"
                      name="personalInfo.email"
                      value={formData.personalInfo.email}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.phone')} *</FormLabel>
                    <FormInput
                      type="tel"
                      name="personalInfo.phone"
                      value={formData.personalInfo.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.age')} *</FormLabel>
                    <FormInput
                      type="number"
                      name="personalInfo.age"
                      value={formData.personalInfo.age}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup className="full-width">
                    <FormLabel>{t('volunteer.form.address')}</FormLabel>
                    <FormInput
                      type="text"
                      name="personalInfo.address"
                      value={formData.personalInfo.address}
                      onChange={handleInputChange}
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection>
                <h3>🚨 {t('volunteer.form.emergencyContact')}</h3>
                
                <FormGrid>
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.emergencyName')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="emergencyContact.name"
                      value={formData.emergencyContact.name}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.emergencyPhone')} *</FormLabel>
                    <FormInput
                      type="tel"
                      name="emergencyContact.phone"
                      value={formData.emergencyContact.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <FormLabel>{t('volunteer.form.emergencyRelationship')} *</FormLabel>
                    <FormInput
                      type="text"
                      name="emergencyContact.relationship"
                      value={formData.emergencyContact.relationship}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                </FormGrid>
              </FormSection>

              <FormSection>
                <h3>
                  <FaClock />
                  {t('volunteer.form.availability')}
                </h3>
                
                <FormGroup>
                  <FormLabel>{t('volunteer.form.days')}</FormLabel>
                  <CheckboxGrid>
                    {days.map(day => (
                      <CheckboxGroup key={day}>
                        <input
                          type="checkbox"
                          value={day}
                          checked={formData.availability.days.includes(day)}
                          onChange={(e) => handleArrayChange(e, 'days', 'availability')}
                        />
                        <FormLabel>{day.charAt(0).toUpperCase() + day.slice(1)}</FormLabel>
                      </CheckboxGroup>
                    ))}
                  </CheckboxGrid>
                </FormGroup>
                
                <FormGroup>
                  <FormLabel>{t('volunteer.form.timeSlots')}</FormLabel>
                  <CheckboxGrid>
                    {timeSlots.map(slot => (
                      <CheckboxGroup key={slot}>
                        <input
                          type="checkbox"
                          value={slot}
                          checked={formData.availability.timeSlots.includes(slot)}
                          onChange={(e) => handleArrayChange(e, 'timeSlots', 'availability')}
                        />
                        <FormLabel>{slot.charAt(0).toUpperCase() + slot.slice(1)}</FormLabel>
                      </CheckboxGroup>
                    ))}
                  </CheckboxGrid>
                </FormGroup>
              </FormSection>

              <FormSection>
                <h3>
                  <FaHeart />
                  {t('volunteer.form.interests')}
                </h3>
                
                <CheckboxGrid>
                  {interestOptions.map(interest => (
                    <CheckboxGroup key={interest}>
                      <input
                        type="checkbox"
                        value={interest}
                        checked={formData.interests.includes(interest)}
                        onChange={(e) => handleArrayChange(e, 'interests')}
                      />
                      <FormLabel>{interest.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</FormLabel>
                    </CheckboxGroup>
                  ))}
                </CheckboxGrid>
              </FormSection>

              <FormSection>
                <h3>📝 {t('volunteer.form.experience')}</h3>
                
                <CheckboxGroup>
                  <input
                    type="checkbox"
                    name="experience.withAnimals"
                    checked={formData.experience.withAnimals}
                    onChange={handleInputChange}
                  />
                  <FormLabel>{t('volunteer.form.withAnimals')}</FormLabel>
                </CheckboxGroup>
                
                <FormGroup>
                  <FormLabel>{t('volunteer.form.description')}</FormLabel>
                  <FormTextarea
                    name="experience.description"
                    value={formData.experience.description}
                    onChange={handleInputChange}
                    placeholder="Describe your experience with animals..."
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel>{t('volunteer.form.previousVolunteering')}</FormLabel>
                  <FormTextarea
                    name="experience.previousVolunteering"
                    value={formData.experience.previousVolunteering}
                    onChange={handleInputChange}
                    placeholder="Tell us about any previous volunteering experience..."
                  />
                </FormGroup>
              </FormSection>

              <FormSection>
                <h3>🛠️ {t('volunteer.form.skills')}</h3>
                
                <CheckboxGrid>
                  {skillOptions.map(skill => (
                    <CheckboxGroup key={skill}>
                      <input
                        type="checkbox"
                        value={skill}
                        checked={formData.skills.includes(skill)}
                        onChange={(e) => handleArrayChange(e, 'skills')}
                      />
                      <FormLabel>{skill.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</FormLabel>
                    </CheckboxGroup>
                  ))}
                </CheckboxGrid>
              </FormSection>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('common.loading') : t('volunteer.form.submitButton')}
              </SubmitButton>
            </form>
          )}
        </FormContainer>
      </VolunteerContent>
    </VolunteerContainer>
  );
};

export default Volunteer;
