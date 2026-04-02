# Desafio Técnico - Calculadora de Tarifário

Um tarifário é o mecanismo que define o valor final pago pelo hóspede em uma reserva.

Este projeto é uma mini calculadora de tarifário capaz de simular o valor total de uma estadia com base nas seguintes regras: preço da diária, estadia mínima e descontos para reservas de longa duração.

## Como rodar o projeto

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173/`.

---

## Regras implementadas

### Validação do formulário

- Todos os campos são obrigatórios
- Check-in e check-out não podem estar no passado
- Check-out deve ser posterior ao check-in
- Cada tipo de acomodação possui uma estadia mínima—caso o intervalo selecionado seja inferior, um erro é exibido no campo de check-out
- O número de adultos deve ser de pelo menos 1

### Cálculo de tarifário

- O valor total é calculado com base no tipo de acomodação, na diária correspondente e no número de noites
- Taxas e descontos são aplicados sobre o subtotal:
    - Adicional de R$50 para cada adulto adicional por noite
    - Acréscimo de 20% nas diárias de fim de semana
    - Desconto de 10% do total para estadias de mais de 7 dias
    - Taxa de limpeza
- O resultado é exibido em um resumo detalhado

## Decisões técnicas

### Componentização

Os componentes de UI (`Input`, `Select`, `Button`, `Field`, `Card`) foram construídos de forma reutilizável e desacoplada, recebendo seus dados exclusivamente via props.

O componente `Field` agrupa label, input e mensagem de erro, centralizando a lógica de foco e exibição de erros em um único lugar.

### Formulário

A lógica de estado e validação foi extraída para o hook `useReservationForm`, separando responsabilidades entre UI e lógica de negócio.

Por ser um formulário simples, optei por não utilizar ferramentas como `react-hook-form` que traria complexidade demais para um projeto dessa escala.

#### Acessibilidade

- Todos os campos possuem `<label>` associado via `htmlFor`
- Campos com erro recebem `aria-invalid` e `aria-describedby` apontando para a mensagem de erro
- Mensagens de erro utilizam `role="alert"` para serem anunciadas por leitores de tela
- O indicador de foco foi mantido em todos os elementos interativos

### Estilização

Tailwind CSS foi utilizado para estilização. A escolha se justifica pela agilidade no desenvolvimento, suporte nativo a responsividade e consistência visual sem a necessidade de arquivos CSS separados.

Para projetos maiores, caberia avaliar a compatibilidade dos requisitos com Tailwind vs CSS puro, SCSS ou CSS-in-JS para decidir qual a melhor escolha.

Esse projeto tem responsividade o suficiente para ser funcional e legível, mas sem layouts mais dinamicos durante a alteração do tamanho da tela.

### Arquitetura de pastas

Esse projeto foi estruturado em uma arquitetura baseada no Clean Architecture e focada em feature.

#### `src/assets`

Pasta para coisas como fontes, ícones, imagens, SVGs.

#### `src/common`

Pasta para componentes react reutilizáveis, em sua maioria componentes de UI, mas não só isso.

#### `src/reservations`

Normalmente faço `src/features`, mas esse projeto acabou tendo uma única feature, então deixei o `reservation` direto.

Dentro de cada feature há o desmembramento dos arquivos por responsabilidade. Por exemplo `reservation.hooks.js` e `reservation.utils.js`

Para projetos maiores, teria arquivos `.types.ts` (se o projeto for em TS), `.adapters.js`, `.services.js`, etc. Isso tudo é pra separar as responsabilidades de cada uma das entidades.

#### `src/utils`

Pasta para funções utilitárias. No momento só tem o gerador de IDs. Mas com o crescimento do projeto incluiria parsers de data, parsers de string. Funções genéricas, não específicas e que podem ser usadas em vários lugares.

#### Legibilidade

Para deixar os componentes o mais legível possível, separei a lógica de negócio do componente visual em React com o auxílio de hooks customizados, deixando apenas o mínimo necessário dentro do componente.

#### Reusabilidade

Os componentes mais básicos foram adicionados à pasta `src/common` para serem reaproveitados. Inputs, Select, Fields e Buttons foram criados para serem genéricos, mas escaláveis.

Seguindo essa estrutura é possível expandir esses componentes, adicionando variantes com o mínimo de esforço.

## Próximos passos

- Adicionar testes unitários e de integração (para o escopo desse projeto, esses dois tipos são o suficiente)
- Adicionar skeletons como loading state
- Adicionar um histórico para exibir os cálculos anteriores
- Utilizar o `useId()` para evitar que haja conflito nos componentes de formulário. Hoje o ID é definido pelo usuário. Como o componente pode ser usado em qualquer lugar, não há garantia que que sejam realmente únicos. Com esses hook é possivel ter essa garantia.

## Screenshots

![Tela formulário vazio](./src/assets/images/screenshot2.png)
![Tela formulário Erro](./src/assets/images/screenshot3.png)
![Tela resultado](./src/assets/images/screenshot4.png)
