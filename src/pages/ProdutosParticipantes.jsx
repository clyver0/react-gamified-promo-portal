import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useProducts } from "../Components/Produtos-Participantes/useProducts";
import { filterProducts } from "../Components/Produtos-Participantes/filterProducts";
import { Search } from "../Components/Search";
import { Title } from "../Components/Title";
import Container from "../Components/Container";
import { Loading } from "../Components/Loading";
import { ProductsLi } from "../Components/Produtos-Participantes/ProductsLi";
import { SelectProducts } from "../Components/Produtos-Participantes/SelectProducts";
import { Animation } from "../data/Animation";

export const ProdutosParticipantes = () => {
  const [word, setWord] = useState("");
  const [marca, setMarca] = useState("");
  const { data, loading } = useProducts();

  const filteredData = useMemo(
    () =>
      filterProducts({
        data,
        word,
        marca,
      }),
    [data, word, marca],
  );

  const marcasList = data.map((item, index) => ({
    text: item.marca,
    value: item.marca,
  }));

  // const getMarcas = (data) => {
  //   const unique = [...new Set(data.map((item) => item.marca))];

  //   return unique
  //     .sort((a, b) => a.localeCompare(b))
  //     .map((marca) => ({
  //       text: marca,
  //       value: marca,
  //     }));
  // };

  return (
    <section id="produtos-participantes" className="main-internas ">
      <Title
        titleImg={"/images/titles/produtos-participantes.webp"}
        alt={"Produtos Participantes"}
        className={"w-72!"}
      />
      {loading ? (
        <Loading />
      ) : (
        <div className="content-internas">
          <Container secondary reverse className="product-filters">
            <div className="product-filter-wrapper">
              <h3 className="product-filter-label">Produto</h3>
              <Search
                placeholder="Busque por nome, marca ou EAN"
                onChange={(e) => setWord(e.target.value.toLowerCase())}
                word={word}
              />
            </div>
            {/* <div className="product-filter-wrapper">
              <h3 className="product-filter-label">Marca</h3>
              <SelectProducts
                label="Marca"
                name="Selecionar marca"
                value={marca}
                disabled={false}
                onChange={(e) => setMarca(e.target.value)}
                options={marcasList}
                optionDefault="Selecione a marca"
                className=""
              />
            </div> */}
            {console.log(marca)}
          </Container>

          <Container className="products-list" secondary>
            {filteredData.length === 0 ? (
              <p className="">Nenhum resultado encontrado.</p>
            ) : (
              <>
                <ProductsLi
                  spanA="Nome"
                  // spanB="Marca"
                  spanC="Ean"
                  className="products-li-labels"
                  spanClassName="products-li-span-label"
                />
                <ul className="products-ul ">
                  {filteredData.map((item, index) => (
                    <ProductsLi
                      key={item.ean ? `${item.ean}-${index}` : index} // Fallback para índice
                      spanA={item.produto}
                      spanB={item.marca}
                      spanC={item.ean}
                    />
                  ))}
                </ul>
              </>
            )}
          </Container>
        </div>
      )}
    </section>
  );
};
