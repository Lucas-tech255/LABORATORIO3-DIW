# Sistema de Matrículas — Front-end

Versão básica e parcial do Laboratório 03 de DIW, com HTML, CSS, JavaScript e Bootstrap 5.

## Como abrir

Abra `index.html` com o Live Server do VS Code ou diretamente no navegador. As bibliotecas estão na pasta `vendor`, então não precisa instalar dependências nem configurar Supabase.

## O que foi implementado

- Layout de acesso e navegação entre as áreas de aluno, professor e secretaria.
- Listagem de disciplinas com pesquisa por nome.
- Seleção de primeiras opções e alternativas, contadores e resumo local.
- Conferência visual de quatro primeiras opções e até duas alternativas.
- Exibição de alunos de exemplo por turma e ofertas do semestre.
- Layout responsivo com Bootstrap.

## O que não foi implementado

Autenticação real, cadastro de usuários, banco Supabase, persistência de matrículas, cancelamento persistente, manutenção de cadastros, encerramento do período e integração com cobranças. Os dados são fictícios e ficam somente no JavaScript. Atualizar a página apaga a seleção.

As listas da área do professor são exemplos independentes; não são atualizadas pelas escolhas do aluno. Os números de inscritos também são ilustrativos.

Este ZIP contém somente o front-end solicitado, não a entrega completa exigida pelo PDF. Diagramas UML e demais documentos da atividade não estão incluídos nesta versão.

## Arquivos

- `index.html`: estrutura das telas.
- `style.css`: estilos próprios.
- `script.js`: interações locais.
- `vendor/`: CSS do Bootstrap 5.3.3 e licença MIT.

Dados, nomes e turmas são exemplos para apresentação da interface. Bootstrap: https://getbootstrap.com/
