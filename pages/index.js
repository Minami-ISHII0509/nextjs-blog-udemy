import Layout, { siteTitle } from "@/components/Layout";
import Link from "next/link";
import utilStyle from "../styles/utils.module.css";
import styles from "../styles/Home.module.css";
import Head from "next/head";

// SSGの場合
export async function getStaticProps() {
  const { getAllPostsData } = await import("@/lib/post");
  const allPostsData = getAllPostsData(); // id, title, date, thumbnail
  console.log(allPostsData);

  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section>
        <p className={utilStyle.headingMd}>
          私はフロントエンドエンジニアで、ReactとNext.jsを勉強中です。このブログは勉強用です。
        </p>
      </section>

      <section className={`${utilStyle.headingMd} ${utilStyle.padding1px}`}>
        <h2>✍エンジニアのブログ</h2>
        <div className={styles.grid}>
          {allPostsData.map(({ id, title, date, thumbnail }) => (
            <article key={id}>
              <Link href={`/posts/${id}`}>
                <img src={`${thumbnail}`} className={styles.thumbnailImage} />
              </Link>
              <Link href="/">
                <p className={utilStyle.boldText}>{title}</p>
              </Link>
              <br />
              <small className={utilStyle.lightText}>{date}</small>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
