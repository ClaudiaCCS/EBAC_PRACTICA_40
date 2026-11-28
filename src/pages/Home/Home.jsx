
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import { useState } from 'react';

import HeroBanner from '../../components/HeroBanner/HeroBanner';
import ProductCard from '../../components/ProductCard/ProductCard';

const HomeContainer = styled.main`
  background: ${({ theme }) => theme.colors.background};
  min-height: 100vh;
`;

const CatalogSection = styled.section`
  padding: 60px 5%;
  scroll-margin-top: 110px;
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.secondary};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: clamp(28px, 4vw, 38px);
  text-align: center;
  margin-bottom: 12px;
`;

const SectionSubtitle = styled.p`
  text-align: center;
  color: #82777B;
  margin-bottom: 40px;
  font-size: 15px;
`;


const SearchControls = styled.div`
  max-width: 950px;
  margin: 0 auto 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 14px 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: white;
  color: ${({ theme }) => theme.colors.text};
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(217, 154, 175, 0.15);
  }

  &::placeholder {
    color: #A99BA0;
  }
`;

const CategorySelect = styled.select`
  min-width: 220px;
  padding: 14px 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: white;
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const ResultsMessage = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 25px;
  font-size: 14px;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 45px 20px;
  color: ${({ theme }) => theme.colors.textSecondary};
  background: white;
  border-radius: 15px;
  box-shadow: ${({ theme }) => theme.shadows.soft};

  h3 {
    font-family: ${({ theme }) => theme.fonts.secondary};
    margin-bottom: 10px;
    font-size: 23px;
  }
`;


const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 25px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }

  @media (max-width: 400px) {
    grid-template-columns: 1fr;
  }
`;

function Home() {
  const products = useSelector(
    (state) => state.products.items
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const categories = [
    'Todas',
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === 'Todas' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <HomeContainer>
      <HeroBanner />

      <CatalogSection id="productos">
        <SectionTitle>
          Nuestra colección de belleza
        </SectionTitle>

        <SectionSubtitle>
          Descubre productos seleccionados para resaltar
          tu belleza y expresar tu estilo.
        </SectionSubtitle>


        <SearchControls>
          <SearchInput
            type="search"
            placeholder="Buscar maquillaje, labiales, bases..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Buscar productos"
          />

          <CategorySelect
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filtrar por categoría"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </CategorySelect>
        </SearchControls>

        <ResultsMessage>
          Mostrando {filteredProducts.length} de {products.length} productos
        </ResultsMessage>

        {filteredProducts.length > 0 ? (
          <ProductGrid>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </ProductGrid>
        ) : (
          <EmptyMessage>
            <h3>No encontramos productos</h3>
            <p>
              Intenta buscar con otro nombre o selecciona
              una categoría diferente.
            </p>
          </EmptyMessage>
        )}


      </CatalogSection>
    </HomeContainer>
  );
}

export default Home;
