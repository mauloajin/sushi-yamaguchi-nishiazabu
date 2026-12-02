import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "鮨 山口｜東京・西麻布・店舗案内", "description": "乃木坂・六本木から歩ける、西麻布の鮨 山口。豊洲から仕入れる旬の魚介を、米酢の「白」と赤酢の「赤」のシャリで仕立てます。木のぬくもりを感じるカウンターで、おまかせコースを。", "alternates": {"canonical": "https://sushi-yamaguchi-nishiazabu.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "鮨 山口｜東京・西麻布", "description": "乃木坂・六本木から歩ける、西麻布の鮨 山口。豊洲から仕入れる旬の魚介を、米酢の「白」と赤酢の「赤」のシャリで仕立てます。木のぬくもりを感じるカウンターで、おまかせコースを。", "url": "https://sushi-yamaguchi-nishiazabu.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://sushi-yamaguchi-nishiazabu.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "鮨 山口", "description": "乃木坂・六本木から歩ける、西麻布の鮨 山口。豊洲から仕入れる旬の魚介を、米酢の「白」と赤酢の「赤」のシャリで仕立てます。木のぬくもりを感じるカウンターで、おまかせコースを。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"鮨 山口｜Omakase Sushi 西麻布", openGraph:{...originalMetadata.openGraph,title:"鮨 山口｜Omakase Sushi 西麻布"},twitter:{...originalMetadata.twitter,title:"鮨 山口｜Omakase Sushi 西麻布"}};
