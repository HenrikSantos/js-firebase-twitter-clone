# Pulse · Twitter clone
Uma experiência de rede social com Next.js, Firebase e React, originalmente criada como um estudo das funções básicas do Twitter. O projeto não é afiliado ao X.

## Recursos
- Feed em tempo real com Firestore, pesquisa por autor/conteúdo e ordenação por curtidas.
- Autenticação via Google, novas publicações, curtidas e respostas.
- Interface responsiva, temas claro/escuro e navegação acessível.
- Demonstração local em **/demo** com conteúdo fictício e interações em memória, sem autenticação ou escrita no Firebase. A página principal também utiliza essa demonstração quando não há configuração do Firebase.

## Executar
```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para conectar um projeto Firebase, copie `.env.example` para `.env.local` e preencha as variáveis públicas do cliente. Ative o provedor Google no Firebase Authentication e configure as regras adequadas da coleção `posts` antes de disponibilizar o feed real. As credenciais administrativas e de serviço não devem ser adicionadas ao frontend ou ao Git.

## Verificações
```bash
npm test -- --runInBand
npm run lint
npm run build
```

Projeto público: https://js-firebase-twitter-clone.vercel.app/
