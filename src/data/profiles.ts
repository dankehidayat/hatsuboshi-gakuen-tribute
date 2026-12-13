export type IdolProfile = {
  slug: string;
  age: string;
  birthday: string;
  height: string;
  blood: string;
  hometown: string;
  hobby: string;
  skill: string;
};

export const profiles: Record<string, IdolProfile> = {
  saki: {"slug":"saki","age":"16歳","birthday":"4月2日","height":"152cm","blood":"A型","hometown":"愛知県","hobby":"勝負ごと全般","skill":"運動全般、家事全般、マッサージ"},
  temari: {"slug":"temari","age":"15歳","birthday":"6月3日","height":"162cm","blood":"AB型","hometown":"京都府","hobby":"美味しいものを食べること（封印中）","skill":"歌"},
  kotone: {"slug":"kotone","age":"15歳","birthday":"4月29日","height":"156cm","blood":"O型","hometown":"埼玉県","hobby":"お金を稼ぐこと","skill":"ダンス、人の顔と名前を覚えること"},
  lilja: {"slug":"lilja","age":"15歳","birthday":"7月24日","height":"161cm","blood":"B型","hometown":"スウェーデン","hobby":"お菓子作り、日本のアニメ","skill":"お菓子作り、ゲーム"},
  sumika: {"slug":"sumika","age":"15歳","birthday":"11月11日","height":"168cm","blood":"O型","hometown":"北海道","hobby":"カラオケ、SNS","skill":"身体が柔らかい"},
  china: {"slug":"china","age":"15歳","birthday":"8月1日","height":"148cm","blood":"O型","hometown":"神奈川県","hobby":"お絵描き","skill":"元気なあいさつ、動物に好かれること"},
  hiro: {"slug":"hiro","age":"15歳","birthday":"12月21日","height":"159cm","blood":"AB型","hometown":"秋田県","hobby":"苦手分野に挑戦すること、観葉植物を育てること","skill":"学業全般、物理、数学、パズル"},
  ume: {"slug":"ume","age":"15歳","birthday":"4月1日","height":"158cm","blood":"AB型","hometown":"愛知県","hobby":"お姉ちゃんとの勝負","skill":"スポーツ全般、マッサージ"},
  misuzu: {"slug":"misuzu","age":"15歳","birthday":"2月6日","height":"160cm","blood":"B型","hometown":"京都府","hobby":"お昼寝、お散歩","skill":"料理、生け花、体内時計が正確"},
  kanae: {"slug":"kanae","age":"15歳","birthday":"8月20日","height":"165cm","blood":"A型","hometown":"静岡県","hobby":"お嬢様のお世話、ファンクラブの運営","skill":"家事、護身術、歴史雑学"},
  mao: {"slug":"mao","age":"17歳","birthday":"1月18日","height":"157cm","blood":"A型","hometown":"兵庫県","hobby":"他人の面倒を見ること、観劇","skill":"格闘技、手先が器用"},
  rinami: {"slug":"rinami","age":"17歳","birthday":"3月5日","height":"166cm","blood":"A型","hometown":"福岡県","hobby":"カフェ巡り、コスメ集め","skill":"料理、裁縫・手芸"},
  sena: {"slug":"sena","age":"17歳","birthday":"12月7日","height":"170cm","blood":"A型","hometown":"東京都","hobby":"レッスン、才能のあるアイドルを見つけること","skill":"アイドルの才能を見抜くこと"},
  tsubame: {"slug":"tsubame","age":"17歳","birthday":"5月20日","height":"169cm","blood":"O型","hometown":"東京都","hobby":"書道、歴史（日本史）、読書","skill":"秘書技能全般、数学、書道"},
};
