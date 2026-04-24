import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="zh-CN">
      <Head>
        <title>DeepPortal - AI 大模型集成门户</title>
        <meta name="description" content="一次输入，多模型协同思考，最终统一决策输出" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}