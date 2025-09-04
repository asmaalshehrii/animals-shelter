import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaPaw, FaHeart, FaFilter, FaSearch } from 'react-icons/fa';
import axios from 'axios';

const AdoptionContainer = styled.div`
  margin-top: 70px;
  padding: 80px 0;
`;

const AdoptionContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const AdoptionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const AdoptionTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const AdoptionSubtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textLight};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FilterSection = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
`;

const FilterButton = styled.button`
  padding: 12px 24px;
  border: 2px solid ${props => props.active ? props.theme.colors.primary : props.theme.colors.border};
  background: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.text};
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
    background: ${props => props.active ? props.theme.colors.primaryDark : props.theme.colors.primary};
    color: white;
  }
`;

const AnimalsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const AnimalCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows.md};
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const AnimalImage = styled.div`
  height: 250px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.secondary} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: white;
`;

const AnimalInfo = styled.div`
  padding: 24px;
`;

const AnimalName = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: ${props => props.theme.colors.text};
`;

const AnimalDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 20px;
  
  span {
    color: ${props => props.theme.colors.textLight};
    font-size: 0.9rem;
  }
`;

const AnimalActions = styled.div`
  display: flex;
  gap: 12px;
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 40px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  
  h2 {
    font-size: 1.75rem;
    font-weight: 600;
    color: ${props => props.theme.colors.text};
  }
  
  button {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: ${props => props.theme.colors.textLight};
    
    &:hover {
      color: ${props => props.theme.colors.text};
    }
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
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
`;

const Adoption = () => {
  const { t } = useTranslation();
  const [animals, setAnimals] = useState([]);
  const [filteredAnimals, setFilteredAnimals] = useState([]);
  const [selectedSpecies, setSelectedSpecies] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Mock data for demonstration
    const mockAnimals = [
      {
        _id: '1',
        name: 'Buddy',
        species: 'dog',
        age: 3,
        gender: 'male',
        size: 'medium',
        color: 'Golden',
        description: { en: 'Friendly and energetic dog', ar: 'كلب ودود ونشط' },
        images: [],
        adoptionStatus: 'available'
      },
      {
        _id: '2',
        name: 'Luna',
        species: 'cat',
        age: 2,
        gender: 'female',
        size: 'small',
        color: 'Black',
        description: { en: 'Calm and affectionate cat', ar: 'قطة هادئة ومحبة' },
        images: [],
        adoptionStatus: 'available'
      },
      {
        _id: '3',
        name: 'Charlie',
        species: 'dog',
        age: 5,
        gender: 'male',
        size: 'large',
        color: 'Brown',
        description: { en: 'Gentle giant, great with kids', ar: 'عملاق لطيف، رائع مع الأطفال' },
        images: [],
        adoptionStatus: 'available'
      }
    ];
    
    setAnimals(mockAnimals);
    setFilteredAnimals(mockAnimals);
  }, []);

  useEffect(() => {
    if (selectedSpecies === 'all') {
      setFilteredAnimals(animals);
    } else {
      setFilteredAnimals(animals.filter(animal => animal.species === selectedSpecies));
    }
  }, [selectedSpecies, animals]);

  const handleAdoptClick = (animal) => {
    setSelectedAnimal(animal);
    setFormData({
      animal: animal._id,
      adopter: {
        name: '',
        email: '',
        phone: '',
        address: '',
        age: '',
        occupation: '',
        experience: '',
        livingSituation: '',
        hasOtherPets: false,
        hasChildren: false,
        yardAccess: false
      }
    });
    setShowModal(true);
  };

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
        setShowModal(false);
        setShowSuccess(false);
        setFormData({});
      }, 3000);
    } catch (error) {
      console.error('Error submitting adoption application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSpeciesEmoji = (species) => {
    switch (species) {
      case 'dog': return '🐕';
      case 'cat': return '🐱';
      case 'bird': return '🐦';
      case 'rabbit': return '🐰';
      default: return '🐾';
    }
  };

  return (
    <AdoptionContainer>
      <AdoptionContent>
        <AdoptionHeader>
          <AdoptionTitle>{t('adoption.title')}</AdoptionTitle>
          <AdoptionSubtitle>{t('adoption.subtitle')}</AdoptionSubtitle>
        </AdoptionHeader>

        <FilterSection>
          <FilterButton
            active={selectedSpecies === 'all'}
            onClick={() => setSelectedSpecies('all')}
          >
            {t('adoption.filter.all')}
          </FilterButton>
          <FilterButton
            active={selectedSpecies === 'dog'}
            onClick={() => setSelectedSpecies('dog')}
          >
            {t('adoption.filter.dogs')}
          </FilterButton>
          <FilterButton
            active={selectedSpecies === 'cat'}
            onClick={() => setSelectedSpecies('cat')}
          >
            {t('adoption.filter.cats')}
          </FilterButton>
          <FilterButton
            active={selectedSpecies === 'bird'}
            onClick={() => setSelectedSpecies('bird')}
          >
            {t('adoption.filter.birds')}
          </FilterButton>
          <FilterButton
            active={selectedSpecies === 'other'}
            onClick={() => setSelectedSpecies('other')}
          >
            {t('adoption.filter.other')}
          </FilterButton>
        </FilterSection>

        <AnimalsGrid>
          {filteredAnimals.map((animal) => (
            <AnimalCard key={animal._id}>
              <AnimalImage>
                {getSpeciesEmoji(animal.species)}
              </AnimalImage>
              <AnimalInfo>
                <AnimalName>{animal.name}</AnimalName>
                <AnimalDetails>
                  <span><strong>{t('adoption.animalCard.age')}:</strong> {animal.age} years</span>
                  <span><strong>{t('adoption.animalCard.gender')}:</strong> {t(`common.${animal.gender}`)}</span>
                  <span><strong>{t('adoption.animalCard.size')}:</strong> {animal.size}</span>
                  <span><strong>Color:</strong> {animal.color}</span>
                </AnimalDetails>
                <AnimalActions>
                  <SubmitButton onClick={() => handleAdoptClick(animal)}>
                    <FaHeart /> {t('adoption.animalCard.adoptButton')}
                  </SubmitButton>
                </AnimalActions>
              </AnimalInfo>
            </AnimalCard>
          ))}
        </AnimalsGrid>

        {showModal && (
          <Modal onClick={() => setShowModal(false)}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <ModalHeader>
                <h2>{t('adoption.form.title')}</h2>
                <button onClick={() => setShowModal(false)}>×</button>
              </ModalHeader>

              {showSuccess ? (
                <SuccessMessage>
                  {t('adoption.form.success')}
                </SuccessMessage>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ marginBottom: '20px', color: '#4F46E5' }}>
                    {t('adoption.form.personalInfo')}
                  </h3>
                  
                  <FormGrid>
                    <FormGroup>
                      <FormLabel>{t('adoption.form.name')} *</FormLabel>
                      <FormInput
                        type="text"
                        name="adopter.name"
                        value={formData.adopter?.name || ''}
                        onChange={handleInputChange}
                        required
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <FormLabel>{t('adoption.form.email')} *</FormLabel>
                      <FormInput
                        type="email"
                        name="adopter.email"
                        value={formData.adopter?.email || ''}
                        onChange={handleInputChange}
                        required
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <FormLabel>{t('adoption.form.phone')} *</FormLabel>
                      <FormInput
                        type="tel"
                        name="adopter.phone"
                        value={formData.adopter?.phone || ''}
                        onChange={handleInputChange}
                        required
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <FormLabel>{t('adoption.form.age')} *</FormLabel>
                      <FormInput
                        type="number"
                        name="adopter.age"
                        value={formData.adopter?.age || ''}
                        onChange={handleInputChange}
                        required
                      />
                    </FormGroup>
                  </FormGrid>
                  
                  <FormGroup className="full-width">
                    <FormLabel>{t('adoption.form.address')} *</FormLabel>
                    <FormTextarea
                      name="adopter.address"
                      value={formData.adopter?.address || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </FormGroup>
                  
                  <FormGrid>
                    <FormGroup>
                      <FormLabel>{t('adoption.form.occupation')}</FormLabel>
                      <FormInput
                        type="text"
                        name="adopter.occupation"
                        value={formData.adopter?.occupation || ''}
                        onChange={handleInputChange}
                      />
                    </FormGroup>
                    
                    <FormGroup>
                      <FormLabel>{t('adoption.form.livingSituation')}</FormLabel>
                      <FormSelect
                        name="adopter.livingSituation"
                        value={formData.adopter?.livingSituation || ''}
                        onChange={handleInputChange}
                      >
                        <option value="">Select...</option>
                        <option value="apartment">Apartment</option>
                        <option value="house">House</option>
                        <option value="condo">Condo</option>
                        <option value="other">Other</option>
                      </FormSelect>
                    </FormGroup>
                  </FormGrid>
                  
                  <FormGroup className="full-width">
                    <FormLabel>{t('adoption.form.experience')}</FormLabel>
                    <FormTextarea
                      name="adopter.experience"
                      value={formData.adopter?.experience || ''}
                      onChange={handleInputChange}
                      placeholder="Tell us about your experience with animals..."
                    />
                  </FormGroup>
                  
                  <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                    <CheckboxGroup>
                      <input
                        type="checkbox"
                        name="adopter.hasOtherPets"
                        checked={formData.adopter?.hasOtherPets || false}
                        onChange={handleInputChange}
                      />
                      <FormLabel>{t('adoption.form.hasOtherPets')}</FormLabel>
                    </CheckboxGroup>
                    
                    <CheckboxGroup>
                      <input
                        type="checkbox"
                        name="adopter.hasChildren"
                        checked={formData.adopter?.hasChildren || false}
                        onChange={handleInputChange}
                      />
                      <FormLabel>{t('adoption.form.hasChildren')}</FormLabel>
                    </CheckboxGroup>
                    
                    <CheckboxGroup>
                      <input
                        type="checkbox"
                        name="adopter.yardAccess"
                        checked={formData.adopter?.yardAccess || false}
                        onChange={handleInputChange}
                      />
                      <FormLabel>{t('adoption.form.yardAccess')}</FormLabel>
                    </CheckboxGroup>
                  </div>
                  
                  <SubmitButton type="submit" disabled={isSubmitting}>
                    {isSubmitting ? t('common.loading') : t('adoption.form.submitButton')}
                  </SubmitButton>
                </form>
              )}
            </ModalContent>
          </Modal>
        )}
      </AdoptionContent>
    </AdoptionContainer>
  );
};

export default Adoption;
