/* data.js — Conteúdo do app: vocabulário (HSK 1 e HSK 2), temas, tons e radicais.
 * Tudo em português para falantes de português aprendendo mandarim.
 *
 * Estrutura de cada palavra:
 *   id      — identificador único e estável (usado para salvar progresso)
 *   hanzi   — caractere(s) chinês(es)
 *   pinyin  — pinyin com marcação de tom
 *   pt      — tradução em português
 *   theme   — chave do tema (ver THEMES)
 *   level   — 1 (HSK 1) ou 2 (HSK 2)
 *   ex      — frase de exemplo em chinês
 *   exPinyin— pinyin da frase
 *   exPt    — tradução da frase em português
 */

const THEMES = [
  { key: 'saudacoes', label: 'Saudações e cortesia', icon: '👋' },
  { key: 'numeros',   label: 'Números',              icon: '🔢' },
  { key: 'familia',   label: 'Família e pessoas',    icon: '👨‍👩‍👧' },
  { key: 'comida',    label: 'Comida e bebida',      icon: '🍜' },
  { key: 'tempo',     label: 'Tempo e clima',        icon: '🕒' },
  { key: 'verbos',    label: 'Verbos comuns',        icon: '🏃' },
  { key: 'pronomes',  label: 'Pronomes e perguntas', icon: '❓' },
  { key: 'lugares',   label: 'Lugares',              icon: '📍' },
  { key: 'objetos',   label: 'Objetos do dia a dia', icon: '📱' },
  { key: 'adjetivos', label: 'Adjetivos',            icon: '✨' },
  { key: 'gramatica', label: 'Gramática e partículas', icon: '🔧' },
];

const VOCAB = [
  /* ===================== HSK 1 ===================== */
  // Saudações e cortesia
  { id: 1, hanzi: '你好', pinyin: 'nǐ hǎo', pt: 'olá / oi', theme: 'saudacoes', level: 1, ex: '你好，老师！', exPinyin: 'Nǐ hǎo, lǎoshī!', exPt: 'Olá, professor!' },
  { id: 2, hanzi: '谢谢', pinyin: 'xièxie', pt: 'obrigado(a)', theme: 'saudacoes', level: 1, ex: '谢谢你的茶。', exPinyin: 'Xièxie nǐ de chá.', exPt: 'Obrigado pelo seu chá.' },
  { id: 3, hanzi: '不客气', pinyin: 'bú kèqi', pt: 'de nada', theme: 'saudacoes', level: 1, ex: '不客气，再见！', exPinyin: 'Bú kèqi, zàijiàn!', exPt: 'De nada, até logo!' },
  { id: 4, hanzi: '对不起', pinyin: 'duìbuqǐ', pt: 'desculpe', theme: 'saudacoes', level: 1, ex: '对不起，我来晚了。', exPinyin: 'Duìbuqǐ, wǒ lái wǎn le.', exPt: 'Desculpe, cheguei atrasado.' },
  { id: 5, hanzi: '没关系', pinyin: 'méi guānxi', pt: 'não tem problema', theme: 'saudacoes', level: 1, ex: '没关系，别担心。', exPinyin: 'Méi guānxi, bié dānxīn.', exPt: 'Não tem problema, não se preocupe.' },
  { id: 6, hanzi: '再见', pinyin: 'zàijiàn', pt: 'tchau / até logo', theme: 'saudacoes', level: 1, ex: '老师，再见！', exPinyin: 'Lǎoshī, zàijiàn!', exPt: 'Professor, até logo!' },
  { id: 7, hanzi: '请', pinyin: 'qǐng', pt: 'por favor / convidar', theme: 'saudacoes', level: 1, ex: '请坐。', exPinyin: 'Qǐng zuò.', exPt: 'Sente-se, por favor.' },
  { id: 8, hanzi: '喂', pinyin: 'wèi', pt: 'alô (ao telefone)', theme: 'saudacoes', level: 1, ex: '喂，你好！', exPinyin: 'Wèi, nǐ hǎo!', exPt: 'Alô, olá!' },
  { id: 9, hanzi: '先生', pinyin: 'xiānsheng', pt: 'senhor', theme: 'saudacoes', level: 1, ex: '王先生，您好。', exPinyin: 'Wáng xiānsheng, nín hǎo.', exPt: 'Senhor Wang, bom dia.' },
  { id: 10, hanzi: '小姐', pinyin: 'xiǎojiě', pt: 'senhorita', theme: 'saudacoes', level: 1, ex: '李小姐是我的朋友。', exPinyin: 'Lǐ xiǎojiě shì wǒ de péngyou.', exPt: 'A senhorita Li é minha amiga.' },

  // Números
  { id: 11, hanzi: '一', pinyin: 'yī', pt: 'um', theme: 'numeros', level: 1, ex: '我有一个苹果。', exPinyin: 'Wǒ yǒu yí ge píngguǒ.', exPt: 'Eu tenho uma maçã.' },
  { id: 12, hanzi: '二', pinyin: 'èr', pt: 'dois', theme: 'numeros', level: 1, ex: '我有二十块钱。', exPinyin: 'Wǒ yǒu èrshí kuài qián.', exPt: 'Tenho vinte yuans.' },
  { id: 13, hanzi: '三', pinyin: 'sān', pt: 'três', theme: 'numeros', level: 1, ex: '我们有三个人。', exPinyin: 'Wǒmen yǒu sān ge rén.', exPt: 'Somos três pessoas.' },
  { id: 14, hanzi: '四', pinyin: 'sì', pt: 'quatro', theme: 'numeros', level: 1, ex: '现在四点。', exPinyin: 'Xiànzài sì diǎn.', exPt: 'Agora são quatro horas.' },
  { id: 15, hanzi: '五', pinyin: 'wǔ', pt: 'cinco', theme: 'numeros', level: 1, ex: '我五点回家。', exPinyin: 'Wǒ wǔ diǎn huí jiā.', exPt: 'Eu volto para casa às cinco.' },
  { id: 16, hanzi: '六', pinyin: 'liù', pt: 'seis', theme: 'numeros', level: 1, ex: '他六岁了。', exPinyin: 'Tā liù suì le.', exPt: 'Ele tem seis anos.' },
  { id: 17, hanzi: '七', pinyin: 'qī', pt: 'sete', theme: 'numeros', level: 1, ex: '一个星期有七天。', exPinyin: 'Yí ge xīngqī yǒu qī tiān.', exPt: 'Uma semana tem sete dias.' },
  { id: 18, hanzi: '八', pinyin: 'bā', pt: 'oito', theme: 'numeros', level: 1, ex: '我八点上班。', exPinyin: 'Wǒ bā diǎn shàngbān.', exPt: 'Começo a trabalhar às oito.' },
  { id: 19, hanzi: '九', pinyin: 'jiǔ', pt: 'nove', theme: 'numeros', level: 1, ex: '现在九点了。', exPinyin: 'Xiànzài jiǔ diǎn le.', exPt: 'Agora já são nove horas.' },
  { id: 20, hanzi: '十', pinyin: 'shí', pt: 'dez', theme: 'numeros', level: 1, ex: '这本书十块钱。', exPinyin: 'Zhè běn shū shí kuài qián.', exPt: 'Este livro custa dez yuans.' },
  { id: 21, hanzi: '零', pinyin: 'líng', pt: 'zero', theme: 'numeros', level: 1, ex: '现在是十点零五分。', exPinyin: 'Xiànzài shì shí diǎn líng wǔ fēn.', exPt: 'Agora são dez e cinco.' },
  { id: 22, hanzi: '几', pinyin: 'jǐ', pt: 'quantos (poucos)', theme: 'numeros', level: 1, ex: '你家有几个人？', exPinyin: 'Nǐ jiā yǒu jǐ ge rén?', exPt: 'Quantas pessoas há na sua família?' },
  { id: 23, hanzi: '多少', pinyin: 'duōshao', pt: 'quanto / quantos', theme: 'numeros', level: 1, ex: '这个多少钱？', exPinyin: 'Zhège duōshao qián?', exPt: 'Quanto custa isto?' },
  { id: 24, hanzi: '块', pinyin: 'kuài', pt: 'yuan (dinheiro) / pedaço', theme: 'numeros', level: 1, ex: '苹果五块钱。', exPinyin: 'Píngguǒ wǔ kuài qián.', exPt: 'As maçãs custam cinco yuans.' },
  { id: 25, hanzi: '岁', pinyin: 'suì', pt: 'anos (de idade)', theme: 'numeros', level: 1, ex: '你几岁了？', exPinyin: 'Nǐ jǐ suì le?', exPt: 'Quantos anos você tem?' },
  { id: 26, hanzi: '些', pinyin: 'xiē', pt: 'alguns / um pouco', theme: 'numeros', level: 1, ex: '我买了一些水果。', exPinyin: 'Wǒ mǎi le yìxiē shuǐguǒ.', exPt: 'Comprei algumas frutas.' },
  { id: 27, hanzi: '个', pinyin: 'gè', pt: 'unidade (medida geral)', theme: 'numeros', level: 1, ex: '我想要一个杯子。', exPinyin: 'Wǒ xiǎng yào yí ge bēizi.', exPt: 'Eu quero um copo.' },
  { id: 28, hanzi: '本', pinyin: 'běn', pt: 'medida para livros', theme: 'numeros', level: 1, ex: '我有三本书。', exPinyin: 'Wǒ yǒu sān běn shū.', exPt: 'Eu tenho três livros.' },
  { id: 29, hanzi: '一点儿', pinyin: 'yìdiǎnr', pt: 'um pouco', theme: 'numeros', level: 1, ex: '我会说一点儿汉语。', exPinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ.', exPt: 'Eu sei falar um pouco de chinês.' },

  // Família e pessoas
  { id: 30, hanzi: '爸爸', pinyin: 'bàba', pt: 'pai / papai', theme: 'familia', level: 1, ex: '我爸爸是医生。', exPinyin: 'Wǒ bàba shì yīshēng.', exPt: 'Meu pai é médico.' },
  { id: 31, hanzi: '妈妈', pinyin: 'māma', pt: 'mãe / mamãe', theme: 'familia', level: 1, ex: '妈妈在家做饭。', exPinyin: 'Māma zài jiā zuò fàn.', exPt: 'A mamãe está cozinhando em casa.' },
  { id: 32, hanzi: '儿子', pinyin: 'érzi', pt: 'filho', theme: 'familia', level: 1, ex: '他的儿子很高兴。', exPinyin: 'Tā de érzi hěn gāoxìng.', exPt: 'O filho dele está muito contente.' },
  { id: 33, hanzi: '女儿', pinyin: 'nǚ\'ér', pt: 'filha', theme: 'familia', level: 1, ex: '我女儿喜欢猫。', exPinyin: 'Wǒ nǚ\'ér xǐhuan māo.', exPt: 'Minha filha gosta de gatos.' },
  { id: 34, hanzi: '朋友', pinyin: 'péngyou', pt: 'amigo(a)', theme: 'familia', level: 1, ex: '他是我的好朋友。', exPinyin: 'Tā shì wǒ de hǎo péngyou.', exPt: 'Ele é meu bom amigo.' },
  { id: 35, hanzi: '老师', pinyin: 'lǎoshī', pt: 'professor(a)', theme: 'familia', level: 1, ex: '我的老师是中国人。', exPinyin: 'Wǒ de lǎoshī shì Zhōngguó rén.', exPt: 'Meu professor é chinês.' },
  { id: 36, hanzi: '学生', pinyin: 'xuésheng', pt: 'estudante / aluno', theme: 'familia', level: 1, ex: '我是大学学生。', exPinyin: 'Wǒ shì dàxué xuésheng.', exPt: 'Eu sou universitário.' },
  { id: 37, hanzi: '同学', pinyin: 'tóngxué', pt: 'colega de classe', theme: 'familia', level: 1, ex: '她是我的同学。', exPinyin: 'Tā shì wǒ de tóngxué.', exPt: 'Ela é minha colega de classe.' },
  { id: 38, hanzi: '医生', pinyin: 'yīshēng', pt: 'médico(a)', theme: 'familia', level: 1, ex: '医生在医院工作。', exPinyin: 'Yīshēng zài yīyuàn gōngzuò.', exPt: 'O médico trabalha no hospital.' },
  { id: 39, hanzi: '人', pinyin: 'rén', pt: 'pessoa', theme: 'familia', level: 1, ex: '这里有很多人。', exPinyin: 'Zhèlǐ yǒu hěn duō rén.', exPt: 'Há muitas pessoas aqui.' },

  // Pronomes e perguntas
  { id: 40, hanzi: '我', pinyin: 'wǒ', pt: 'eu / me', theme: 'pronomes', level: 1, ex: '我是学生。', exPinyin: 'Wǒ shì xuésheng.', exPt: 'Eu sou estudante.' },
  { id: 41, hanzi: '你', pinyin: 'nǐ', pt: 'você / tu', theme: 'pronomes', level: 1, ex: '你叫什么名字？', exPinyin: 'Nǐ jiào shénme míngzi?', exPt: 'Como você se chama?' },
  { id: 42, hanzi: '他', pinyin: 'tā', pt: 'ele', theme: 'pronomes', level: 1, ex: '他是我的老师。', exPinyin: 'Tā shì wǒ de lǎoshī.', exPt: 'Ele é meu professor.' },
  { id: 43, hanzi: '她', pinyin: 'tā', pt: 'ela', theme: 'pronomes', level: 1, ex: '她很漂亮。', exPinyin: 'Tā hěn piàoliang.', exPt: 'Ela é muito bonita.' },
  { id: 44, hanzi: '我们', pinyin: 'wǒmen', pt: 'nós', theme: 'pronomes', level: 1, ex: '我们是好朋友。', exPinyin: 'Wǒmen shì hǎo péngyou.', exPt: 'Nós somos bons amigos.' },
  { id: 45, hanzi: '这', pinyin: 'zhè', pt: 'este / isto', theme: 'pronomes', level: 1, ex: '这是我的书。', exPinyin: 'Zhè shì wǒ de shū.', exPt: 'Este é o meu livro.' },
  { id: 46, hanzi: '那', pinyin: 'nà', pt: 'aquele / aquilo', theme: 'pronomes', level: 1, ex: '那是什么？', exPinyin: 'Nà shì shénme?', exPt: 'O que é aquilo?' },
  { id: 47, hanzi: '哪', pinyin: 'nǎ', pt: 'qual', theme: 'pronomes', level: 1, ex: '你是哪国人？', exPinyin: 'Nǐ shì nǎ guó rén?', exPt: 'De que país você é?' },
  { id: 48, hanzi: '哪儿', pinyin: 'nǎr', pt: 'onde', theme: 'pronomes', level: 1, ex: '你在哪儿？', exPinyin: 'Nǐ zài nǎr?', exPt: 'Onde você está?' },
  { id: 49, hanzi: '谁', pinyin: 'shéi', pt: 'quem', theme: 'pronomes', level: 1, ex: '他是谁？', exPinyin: 'Tā shì shéi?', exPt: 'Quem é ele?' },
  { id: 50, hanzi: '什么', pinyin: 'shénme', pt: 'o que / que', theme: 'pronomes', level: 1, ex: '这是什么？', exPinyin: 'Zhè shì shénme?', exPt: 'O que é isto?' },
  { id: 51, hanzi: '怎么', pinyin: 'zěnme', pt: 'como (de que jeito)', theme: 'pronomes', level: 1, ex: '这个字怎么读？', exPinyin: 'Zhège zì zěnme dú?', exPt: 'Como se lê este caractere?' },
  { id: 52, hanzi: '怎么样', pinyin: 'zěnmeyàng', pt: 'que tal / como está', theme: 'pronomes', level: 1, ex: '今天天气怎么样？', exPinyin: 'Jīntiān tiānqì zěnmeyàng?', exPt: 'Como está o tempo hoje?' },

  // Comida e bebida
  { id: 53, hanzi: '吃', pinyin: 'chī', pt: 'comer', theme: 'comida', level: 1, ex: '我想吃米饭。', exPinyin: 'Wǒ xiǎng chī mǐfàn.', exPt: 'Eu quero comer arroz.' },
  { id: 54, hanzi: '喝', pinyin: 'hē', pt: 'beber', theme: 'comida', level: 1, ex: '我喝茶。', exPinyin: 'Wǒ hē chá.', exPt: 'Eu bebo chá.' },
  { id: 55, hanzi: '菜', pinyin: 'cài', pt: 'comida (prato) / legume', theme: 'comida', level: 1, ex: '中国菜很好吃。', exPinyin: 'Zhōngguó cài hěn hǎochī.', exPt: 'A comida chinesa é muito gostosa.' },
  { id: 56, hanzi: '茶', pinyin: 'chá', pt: 'chá', theme: 'comida', level: 1, ex: '我喜欢喝茶。', exPinyin: 'Wǒ xǐhuan hē chá.', exPt: 'Eu gosto de beber chá.' },
  { id: 57, hanzi: '水', pinyin: 'shuǐ', pt: 'água', theme: 'comida', level: 1, ex: '请给我一杯水。', exPinyin: 'Qǐng gěi wǒ yì bēi shuǐ.', exPt: 'Por favor, me dê um copo de água.' },
  { id: 58, hanzi: '米饭', pinyin: 'mǐfàn', pt: 'arroz cozido', theme: 'comida', level: 1, ex: '我每天吃米饭。', exPinyin: 'Wǒ měitiān chī mǐfàn.', exPt: 'Eu como arroz todos os dias.' },
  { id: 59, hanzi: '苹果', pinyin: 'píngguǒ', pt: 'maçã', theme: 'comida', level: 1, ex: '这个苹果很大。', exPinyin: 'Zhège píngguǒ hěn dà.', exPt: 'Esta maçã é bem grande.' },
  { id: 60, hanzi: '水果', pinyin: 'shuǐguǒ', pt: 'fruta', theme: 'comida', level: 1, ex: '我喜欢吃水果。', exPinyin: 'Wǒ xǐhuan chī shuǐguǒ.', exPt: 'Eu gosto de comer frutas.' },
  { id: 61, hanzi: '杯子', pinyin: 'bēizi', pt: 'copo / xícara', theme: 'comida', level: 1, ex: '这个杯子是我的。', exPinyin: 'Zhège bēizi shì wǒ de.', exPt: 'Este copo é meu.' },

  // Tempo e clima
  { id: 62, hanzi: '今天', pinyin: 'jīntiān', pt: 'hoje', theme: 'tempo', level: 1, ex: '今天是星期一。', exPinyin: 'Jīntiān shì xīngqīyī.', exPt: 'Hoje é segunda-feira.' },
  { id: 63, hanzi: '明天', pinyin: 'míngtiān', pt: 'amanhã', theme: 'tempo', level: 1, ex: '明天我去学校。', exPinyin: 'Míngtiān wǒ qù xuéxiào.', exPt: 'Amanhã eu vou à escola.' },
  { id: 64, hanzi: '昨天', pinyin: 'zuótiān', pt: 'ontem', theme: 'tempo', level: 1, ex: '昨天我很忙。', exPinyin: 'Zuótiān wǒ hěn máng.', exPt: 'Ontem eu estava muito ocupado.' },
  { id: 65, hanzi: '现在', pinyin: 'xiànzài', pt: 'agora', theme: 'tempo', level: 1, ex: '现在几点？', exPinyin: 'Xiànzài jǐ diǎn?', exPt: 'Que horas são agora?' },
  { id: 66, hanzi: '上午', pinyin: 'shàngwǔ', pt: 'manhã (até meio-dia)', theme: 'tempo', level: 1, ex: '上午我有课。', exPinyin: 'Shàngwǔ wǒ yǒu kè.', exPt: 'De manhã eu tenho aula.' },
  { id: 67, hanzi: '中午', pinyin: 'zhōngwǔ', pt: 'meio-dia', theme: 'tempo', level: 1, ex: '中午我们一起吃饭。', exPinyin: 'Zhōngwǔ wǒmen yìqǐ chī fàn.', exPt: 'Ao meio-dia nós comemos juntos.' },
  { id: 68, hanzi: '下午', pinyin: 'xiàwǔ', pt: 'tarde', theme: 'tempo', level: 1, ex: '下午我去商店。', exPinyin: 'Xiàwǔ wǒ qù shāngdiàn.', exPt: 'À tarde eu vou à loja.' },
  { id: 69, hanzi: '点', pinyin: 'diǎn', pt: 'hora (em ponto) / ponto', theme: 'tempo', level: 1, ex: '现在三点。', exPinyin: 'Xiànzài sān diǎn.', exPt: 'Agora são três horas.' },
  { id: 70, hanzi: '分钟', pinyin: 'fēnzhōng', pt: 'minuto', theme: 'tempo', level: 1, ex: '请等五分钟。', exPinyin: 'Qǐng děng wǔ fēnzhōng.', exPt: 'Espere cinco minutos, por favor.' },
  { id: 71, hanzi: '时候', pinyin: 'shíhou', pt: 'momento / quando', theme: 'tempo', level: 1, ex: '你什么时候来？', exPinyin: 'Nǐ shénme shíhou lái?', exPt: 'Quando você vem?' },
  { id: 72, hanzi: '星期', pinyin: 'xīngqī', pt: 'semana', theme: 'tempo', level: 1, ex: '今天星期几？', exPinyin: 'Jīntiān xīngqī jǐ?', exPt: 'Que dia da semana é hoje?' },
  { id: 73, hanzi: '年', pinyin: 'nián', pt: 'ano', theme: 'tempo', level: 1, ex: '今年是二〇二六年。', exPinyin: 'Jīnnián shì èr líng èr liù nián.', exPt: 'Este ano é 2026.' },
  { id: 74, hanzi: '月', pinyin: 'yuè', pt: 'mês / lua', theme: 'tempo', level: 1, ex: '这个月我很忙。', exPinyin: 'Zhège yuè wǒ hěn máng.', exPt: 'Este mês estou muito ocupado.' },
  { id: 75, hanzi: '天气', pinyin: 'tiānqì', pt: 'tempo (clima)', theme: 'tempo', level: 1, ex: '今天天气很好。', exPinyin: 'Jīntiān tiānqì hěn hǎo.', exPt: 'Hoje o tempo está ótimo.' },
  { id: 76, hanzi: '下雨', pinyin: 'xià yǔ', pt: 'chover', theme: 'tempo', level: 1, ex: '明天会下雨。', exPinyin: 'Míngtiān huì xià yǔ.', exPt: 'Amanhã vai chover.' },

  // Verbos comuns
  { id: 77, hanzi: '是', pinyin: 'shì', pt: 'ser / é', theme: 'verbos', level: 1, ex: '我是巴西人。', exPinyin: 'Wǒ shì Bāxī rén.', exPt: 'Eu sou brasileiro.' },
  { id: 78, hanzi: '有', pinyin: 'yǒu', pt: 'ter / haver', theme: 'verbos', level: 1, ex: '我有两个朋友。', exPinyin: 'Wǒ yǒu liǎng ge péngyou.', exPt: 'Eu tenho dois amigos.' },
  { id: 79, hanzi: '爱', pinyin: 'ài', pt: 'amar', theme: 'verbos', level: 1, ex: '我爱我的家。', exPinyin: 'Wǒ ài wǒ de jiā.', exPt: 'Eu amo a minha família.' },
  { id: 80, hanzi: '喜欢', pinyin: 'xǐhuan', pt: 'gostar', theme: 'verbos', level: 1, ex: '我喜欢学汉语。', exPinyin: 'Wǒ xǐhuan xué Hànyǔ.', exPt: 'Eu gosto de estudar chinês.' },
  { id: 81, hanzi: '想', pinyin: 'xiǎng', pt: 'querer / pensar / sentir falta', theme: 'verbos', level: 1, ex: '我想喝水。', exPinyin: 'Wǒ xiǎng hē shuǐ.', exPt: 'Eu quero beber água.' },
  { id: 82, hanzi: '看', pinyin: 'kàn', pt: 'olhar / ver / ler', theme: 'verbos', level: 1, ex: '我看电视。', exPinyin: 'Wǒ kàn diànshì.', exPt: 'Eu assisto à televisão.' },
  { id: 83, hanzi: '看见', pinyin: 'kànjiàn', pt: 'ver / avistar', theme: 'verbos', level: 1, ex: '我看见他了。', exPinyin: 'Wǒ kànjiàn tā le.', exPt: 'Eu o vi.' },
  { id: 84, hanzi: '听', pinyin: 'tīng', pt: 'ouvir / escutar', theme: 'verbos', level: 1, ex: '我喜欢听音乐。', exPinyin: 'Wǒ xǐhuan tīng yīnyuè.', exPt: 'Eu gosto de ouvir música.' },
  { id: 85, hanzi: '说话', pinyin: 'shuōhuà', pt: 'falar', theme: 'verbos', level: 1, ex: '老师在说话。', exPinyin: 'Lǎoshī zài shuōhuà.', exPt: 'O professor está falando.' },
  { id: 86, hanzi: '读', pinyin: 'dú', pt: 'ler (em voz alta)', theme: 'verbos', level: 1, ex: '请读这本书。', exPinyin: 'Qǐng dú zhè běn shū.', exPt: 'Por favor, leia este livro.' },
  { id: 87, hanzi: '写', pinyin: 'xiě', pt: 'escrever', theme: 'verbos', level: 1, ex: '我会写汉字。', exPinyin: 'Wǒ huì xiě Hànzì.', exPt: 'Eu sei escrever caracteres chineses.' },
  { id: 88, hanzi: '叫', pinyin: 'jiào', pt: 'chamar(-se)', theme: 'verbos', level: 1, ex: '我叫王明。', exPinyin: 'Wǒ jiào Wáng Míng.', exPt: 'Eu me chamo Wang Ming.' },
  { id: 89, hanzi: '来', pinyin: 'lái', pt: 'vir', theme: 'verbos', level: 1, ex: '请你来我家。', exPinyin: 'Qǐng nǐ lái wǒ jiā.', exPt: 'Por favor, venha à minha casa.' },
  { id: 90, hanzi: '去', pinyin: 'qù', pt: 'ir', theme: 'verbos', level: 1, ex: '我去学校。', exPinyin: 'Wǒ qù xuéxiào.', exPt: 'Eu vou à escola.' },
  { id: 91, hanzi: '回', pinyin: 'huí', pt: 'voltar / regressar', theme: 'verbos', level: 1, ex: '我现在回家。', exPinyin: 'Wǒ xiànzài huí jiā.', exPt: 'Eu vou para casa agora.' },
  { id: 92, hanzi: '买', pinyin: 'mǎi', pt: 'comprar', theme: 'verbos', level: 1, ex: '我想买衣服。', exPinyin: 'Wǒ xiǎng mǎi yīfu.', exPt: 'Eu quero comprar roupas.' },
  { id: 93, hanzi: '开', pinyin: 'kāi', pt: 'abrir / ligar / dirigir', theme: 'verbos', level: 1, ex: '请开门。', exPinyin: 'Qǐng kāi mén.', exPt: 'Por favor, abra a porta.' },
  { id: 94, hanzi: '坐', pinyin: 'zuò', pt: 'sentar / pegar (transporte)', theme: 'verbos', level: 1, ex: '我坐出租车去。', exPinyin: 'Wǒ zuò chūzūchē qù.', exPt: 'Eu vou de táxi.' },
  { id: 95, hanzi: '做', pinyin: 'zuò', pt: 'fazer', theme: 'verbos', level: 1, ex: '你在做什么？', exPinyin: 'Nǐ zài zuò shénme?', exPt: 'O que você está fazendo?' },
  { id: 96, hanzi: '住', pinyin: 'zhù', pt: 'morar', theme: 'verbos', level: 1, ex: '我住在北京。', exPinyin: 'Wǒ zhù zài Běijīng.', exPt: 'Eu moro em Pequim.' },
  { id: 97, hanzi: '工作', pinyin: 'gōngzuò', pt: 'trabalhar / trabalho', theme: 'verbos', level: 1, ex: '他在医院工作。', exPinyin: 'Tā zài yīyuàn gōngzuò.', exPt: 'Ele trabalha no hospital.' },
  { id: 98, hanzi: '学习', pinyin: 'xuéxí', pt: 'estudar / aprender', theme: 'verbos', level: 1, ex: '我学习汉语。', exPinyin: 'Wǒ xuéxí Hànyǔ.', exPt: 'Eu estudo chinês.' },
  { id: 99, hanzi: '睡觉', pinyin: 'shuìjiào', pt: 'dormir', theme: 'verbos', level: 1, ex: '我十点睡觉。', exPinyin: 'Wǒ shí diǎn shuìjiào.', exPt: 'Eu durmo às dez.' },
  { id: 100, hanzi: '打电话', pinyin: 'dǎ diànhuà', pt: 'telefonar', theme: 'verbos', level: 1, ex: '我给妈妈打电话。', exPinyin: 'Wǒ gěi māma dǎ diànhuà.', exPt: 'Eu ligo para a mamãe.' },
  { id: 101, hanzi: '认识', pinyin: 'rènshi', pt: 'conhecer (alguém)', theme: 'verbos', level: 1, ex: '认识你很高兴。', exPinyin: 'Rènshi nǐ hěn gāoxìng.', exPt: 'Prazer em conhecê-lo.' },
  { id: 102, hanzi: '会', pinyin: 'huì', pt: 'saber fazer / poder', theme: 'verbos', level: 1, ex: '我会说汉语。', exPinyin: 'Wǒ huì shuō Hànyǔ.', exPt: 'Eu sei falar chinês.' },
  { id: 103, hanzi: '能', pinyin: 'néng', pt: 'poder / conseguir', theme: 'verbos', level: 1, ex: '你能来吗？', exPinyin: 'Nǐ néng lái ma?', exPt: 'Você pode vir?' },
  { id: 104, hanzi: '在', pinyin: 'zài', pt: 'estar em / em', theme: 'verbos', level: 1, ex: '我在家。', exPinyin: 'Wǒ zài jiā.', exPt: 'Eu estou em casa.' },

  // Lugares
  { id: 105, hanzi: '家', pinyin: 'jiā', pt: 'casa / família', theme: 'lugares', level: 1, ex: '我家有四个人。', exPinyin: 'Wǒ jiā yǒu sì ge rén.', exPt: 'Na minha família somos quatro.' },
  { id: 106, hanzi: '学校', pinyin: 'xuéxiào', pt: 'escola', theme: 'lugares', level: 1, ex: '我们的学校很大。', exPinyin: 'Wǒmen de xuéxiào hěn dà.', exPt: 'Nossa escola é grande.' },
  { id: 107, hanzi: '医院', pinyin: 'yīyuàn', pt: 'hospital', theme: 'lugares', level: 1, ex: '医院在前面。', exPinyin: 'Yīyuàn zài qiánmiàn.', exPt: 'O hospital está em frente.' },
  { id: 108, hanzi: '商店', pinyin: 'shāngdiàn', pt: 'loja', theme: 'lugares', level: 1, ex: '商店里有很多东西。', exPinyin: 'Shāngdiàn lǐ yǒu hěn duō dōngxi.', exPt: 'Há muitas coisas na loja.' },
  { id: 109, hanzi: '饭馆', pinyin: 'fànguǎn', pt: 'restaurante', theme: 'lugares', level: 1, ex: '这个饭馆的菜很好吃。', exPinyin: 'Zhège fànguǎn de cài hěn hǎochī.', exPt: 'A comida deste restaurante é gostosa.' },
  { id: 110, hanzi: '火车站', pinyin: 'huǒchēzhàn', pt: 'estação de trem', theme: 'lugares', level: 1, ex: '火车站在哪儿？', exPinyin: 'Huǒchēzhàn zài nǎr?', exPt: 'Onde fica a estação de trem?' },
  { id: 111, hanzi: '中国', pinyin: 'Zhōngguó', pt: 'China', theme: 'lugares', level: 1, ex: '我想去中国。', exPinyin: 'Wǒ xiǎng qù Zhōngguó.', exPt: 'Eu quero ir para a China.' },
  { id: 112, hanzi: '北京', pinyin: 'Běijīng', pt: 'Pequim', theme: 'lugares', level: 1, ex: '北京是中国的首都。', exPinyin: 'Běijīng shì Zhōngguó de shǒudū.', exPt: 'Pequim é a capital da China.' },
  { id: 113, hanzi: '里', pinyin: 'lǐ', pt: 'dentro / em', theme: 'lugares', level: 1, ex: '猫在房间里。', exPinyin: 'Māo zài fángjiān lǐ.', exPt: 'O gato está dentro do quarto.' },
  { id: 114, hanzi: '上', pinyin: 'shàng', pt: 'em cima / subir', theme: 'lugares', level: 1, ex: '书在桌子上。', exPinyin: 'Shū zài zhuōzi shàng.', exPt: 'O livro está sobre a mesa.' },
  { id: 115, hanzi: '下', pinyin: 'xià', pt: 'embaixo / descer', theme: 'lugares', level: 1, ex: '猫在椅子下。', exPinyin: 'Māo zài yǐzi xià.', exPt: 'O gato está embaixo da cadeira.' },
  { id: 116, hanzi: '前面', pinyin: 'qiánmiàn', pt: 'na frente', theme: 'lugares', level: 1, ex: '学校在前面。', exPinyin: 'Xuéxiào zài qiánmiàn.', exPt: 'A escola fica em frente.' },
  { id: 117, hanzi: '后面', pinyin: 'hòumiàn', pt: 'atrás', theme: 'lugares', level: 1, ex: '商店在后面。', exPinyin: 'Shāngdiàn zài hòumiàn.', exPt: 'A loja fica atrás.' },

  // Objetos do dia a dia
  { id: 118, hanzi: '电脑', pinyin: 'diànnǎo', pt: 'computador', theme: 'objetos', level: 1, ex: '我有一台电脑。', exPinyin: 'Wǒ yǒu yì tái diànnǎo.', exPt: 'Eu tenho um computador.' },
  { id: 119, hanzi: '电视', pinyin: 'diànshì', pt: 'televisão', theme: 'objetos', level: 1, ex: '晚上我看电视。', exPinyin: 'Wǎnshang wǒ kàn diànshì.', exPt: 'À noite eu assisto à TV.' },
  { id: 120, hanzi: '电影', pinyin: 'diànyǐng', pt: 'filme', theme: 'objetos', level: 1, ex: '我们去看电影。', exPinyin: 'Wǒmen qù kàn diànyǐng.', exPt: 'Nós vamos ver um filme.' },
  { id: 121, hanzi: '书', pinyin: 'shū', pt: 'livro', theme: 'objetos', level: 1, ex: '这本书很好。', exPinyin: 'Zhè běn shū hěn hǎo.', exPt: 'Este livro é muito bom.' },
  { id: 122, hanzi: '字', pinyin: 'zì', pt: 'caractere / palavra escrita', theme: 'objetos', level: 1, ex: '这个字怎么写？', exPinyin: 'Zhège zì zěnme xiě?', exPt: 'Como se escreve este caractere?' },
  { id: 123, hanzi: '桌子', pinyin: 'zhuōzi', pt: 'mesa', theme: 'objetos', level: 1, ex: '桌子上有一本书。', exPinyin: 'Zhuōzi shàng yǒu yì běn shū.', exPt: 'Há um livro sobre a mesa.' },
  { id: 124, hanzi: '椅子', pinyin: 'yǐzi', pt: 'cadeira', theme: 'objetos', level: 1, ex: '这把椅子很大。', exPinyin: 'Zhè bǎ yǐzi hěn dà.', exPt: 'Esta cadeira é grande.' },
  { id: 125, hanzi: '衣服', pinyin: 'yīfu', pt: 'roupa', theme: 'objetos', level: 1, ex: '这件衣服很漂亮。', exPinyin: 'Zhè jiàn yīfu hěn piàoliang.', exPt: 'Esta roupa é muito bonita.' },
  { id: 126, hanzi: '钱', pinyin: 'qián', pt: 'dinheiro', theme: 'objetos', level: 1, ex: '我没有钱。', exPinyin: 'Wǒ méiyǒu qián.', exPt: 'Eu não tenho dinheiro.' },
  { id: 127, hanzi: '东西', pinyin: 'dōngxi', pt: 'coisa', theme: 'objetos', level: 1, ex: '我要买点东西。', exPinyin: 'Wǒ yào mǎi diǎn dōngxi.', exPt: 'Eu quero comprar algumas coisas.' },
  { id: 128, hanzi: '飞机', pinyin: 'fēijī', pt: 'avião', theme: 'objetos', level: 1, ex: '我坐飞机去中国。', exPinyin: 'Wǒ zuò fēijī qù Zhōngguó.', exPt: 'Eu vou de avião para a China.' },
  { id: 129, hanzi: '出租车', pinyin: 'chūzūchē', pt: 'táxi', theme: 'objetos', level: 1, ex: '我们坐出租车吧。', exPinyin: 'Wǒmen zuò chūzūchē ba.', exPt: 'Vamos de táxi.' },
  { id: 130, hanzi: '名字', pinyin: 'míngzi', pt: 'nome', theme: 'objetos', level: 1, ex: '你的名字是什么？', exPinyin: 'Nǐ de míngzi shì shénme?', exPt: 'Qual é o seu nome?' },
  { id: 131, hanzi: '汉语', pinyin: 'Hànyǔ', pt: 'língua chinesa (mandarim)', theme: 'objetos', level: 1, ex: '汉语很有意思。', exPinyin: 'Hànyǔ hěn yǒu yìsi.', exPt: 'O chinês é muito interessante.' },
  { id: 132, hanzi: '猫', pinyin: 'māo', pt: 'gato', theme: 'objetos', level: 1, ex: '我有一只猫。', exPinyin: 'Wǒ yǒu yì zhī māo.', exPt: 'Eu tenho um gato.' },
  { id: 133, hanzi: '狗', pinyin: 'gǒu', pt: 'cachorro', theme: 'objetos', level: 1, ex: '这只狗很大。', exPinyin: 'Zhè zhī gǒu hěn dà.', exPt: 'Este cachorro é grande.' },

  // Adjetivos
  { id: 134, hanzi: '好', pinyin: 'hǎo', pt: 'bom', theme: 'adjetivos', level: 1, ex: '今天天气很好。', exPinyin: 'Jīntiān tiānqì hěn hǎo.', exPt: 'O tempo está bom hoje.' },
  { id: 135, hanzi: '大', pinyin: 'dà', pt: 'grande', theme: 'adjetivos', level: 1, ex: '这个房间很大。', exPinyin: 'Zhège fángjiān hěn dà.', exPt: 'Este quarto é grande.' },
  { id: 136, hanzi: '小', pinyin: 'xiǎo', pt: 'pequeno', theme: 'adjetivos', level: 1, ex: '这只猫很小。', exPinyin: 'Zhè zhī māo hěn xiǎo.', exPt: 'Este gato é pequeno.' },
  { id: 137, hanzi: '多', pinyin: 'duō', pt: 'muito / muitos', theme: 'adjetivos', level: 1, ex: '这里人很多。', exPinyin: 'Zhèlǐ rén hěn duō.', exPt: 'Há muita gente aqui.' },
  { id: 138, hanzi: '少', pinyin: 'shǎo', pt: 'pouco / poucos', theme: 'adjetivos', level: 1, ex: '今天人很少。', exPinyin: 'Jīntiān rén hěn shǎo.', exPt: 'Hoje há pouca gente.' },
  { id: 139, hanzi: '冷', pinyin: 'lěng', pt: 'frio', theme: 'adjetivos', level: 1, ex: '今天很冷。', exPinyin: 'Jīntiān hěn lěng.', exPt: 'Hoje está frio.' },
  { id: 140, hanzi: '热', pinyin: 'rè', pt: 'quente / calor', theme: 'adjetivos', level: 1, ex: '夏天很热。', exPinyin: 'Xiàtiān hěn rè.', exPt: 'O verão é quente.' },
  { id: 141, hanzi: '高兴', pinyin: 'gāoxìng', pt: 'feliz / contente', theme: 'adjetivos', level: 1, ex: '我今天很高兴。', exPinyin: 'Wǒ jīntiān hěn gāoxìng.', exPt: 'Hoje estou muito feliz.' },
  { id: 142, hanzi: '漂亮', pinyin: 'piàoliang', pt: 'bonito / bonita', theme: 'adjetivos', level: 1, ex: '她很漂亮。', exPinyin: 'Tā hěn piàoliang.', exPt: 'Ela é muito bonita.' },

  // Gramática e partículas
  { id: 143, hanzi: '的', pinyin: 'de', pt: '(partícula de posse: de)', theme: 'gramatica', level: 1, ex: '这是我的书。', exPinyin: 'Zhè shì wǒ de shū.', exPt: 'Este é o meu livro.' },
  { id: 144, hanzi: '了', pinyin: 'le', pt: '(partícula de ação concluída)', theme: 'gramatica', level: 1, ex: '我吃饭了。', exPinyin: 'Wǒ chī fàn le.', exPt: 'Eu já comi.' },
  { id: 145, hanzi: '吗', pinyin: 'ma', pt: '(partícula de pergunta sim/não)', theme: 'gramatica', level: 1, ex: '你好吗？', exPinyin: 'Nǐ hǎo ma?', exPt: 'Como você está?' },
  { id: 146, hanzi: '呢', pinyin: 'ne', pt: '(partícula de pergunta: e...?)', theme: 'gramatica', level: 1, ex: '我很好，你呢？', exPinyin: 'Wǒ hěn hǎo, nǐ ne?', exPt: 'Eu estou bem, e você?' },
  { id: 147, hanzi: '和', pinyin: 'hé', pt: 'e / com', theme: 'gramatica', level: 1, ex: '我和朋友去学校。', exPinyin: 'Wǒ hé péngyou qù xuéxiào.', exPt: 'Eu e meus amigos vamos à escola.' },
  { id: 148, hanzi: '都', pinyin: 'dōu', pt: 'todos / ambos', theme: 'gramatica', level: 1, ex: '我们都是学生。', exPinyin: 'Wǒmen dōu shì xuésheng.', exPt: 'Todos nós somos estudantes.' },
  { id: 149, hanzi: '很', pinyin: 'hěn', pt: 'muito (intensificador)', theme: 'gramatica', level: 1, ex: '我很好。', exPinyin: 'Wǒ hěn hǎo.', exPt: 'Eu estou muito bem.' },
  { id: 150, hanzi: '太', pinyin: 'tài', pt: 'demais / excessivamente', theme: 'gramatica', level: 1, ex: '这太贵了。', exPinyin: 'Zhè tài guì le.', exPt: 'Isto é caro demais.' },
  { id: 151, hanzi: '不', pinyin: 'bù', pt: 'não', theme: 'gramatica', level: 1, ex: '我不喝茶。', exPinyin: 'Wǒ bù hē chá.', exPt: 'Eu não bebo chá.' },
  { id: 152, hanzi: '没', pinyin: 'méi', pt: 'não (ter / ainda não)', theme: 'gramatica', level: 1, ex: '我没有时间。', exPinyin: 'Wǒ méiyǒu shíjiān.', exPt: 'Eu não tenho tempo.' },

  /* ===================== HSK 2 ===================== */
  // Família e pessoas
  { id: 201, hanzi: '哥哥', pinyin: 'gēge', pt: 'irmão mais velho', theme: 'familia', level: 2, ex: '我哥哥是老师。', exPinyin: 'Wǒ gēge shì lǎoshī.', exPt: 'Meu irmão mais velho é professor.' },
  { id: 202, hanzi: '姐姐', pinyin: 'jiějie', pt: 'irmã mais velha', theme: 'familia', level: 2, ex: '我姐姐很漂亮。', exPinyin: 'Wǒ jiějie hěn piàoliang.', exPt: 'Minha irmã mais velha é bonita.' },
  { id: 203, hanzi: '弟弟', pinyin: 'dìdi', pt: 'irmão mais novo', theme: 'familia', level: 2, ex: '弟弟在玩。', exPinyin: 'Dìdi zài wán.', exPt: 'Meu irmão mais novo está brincando.' },
  { id: 204, hanzi: '妹妹', pinyin: 'mèimei', pt: 'irmã mais nova', theme: 'familia', level: 2, ex: '我妹妹喜欢唱歌。', exPinyin: 'Wǒ mèimei xǐhuan chànggē.', exPt: 'Minha irmã mais nova gosta de cantar.' },
  { id: 205, hanzi: '孩子', pinyin: 'háizi', pt: 'criança / filho(a)', theme: 'familia', level: 2, ex: '他们有两个孩子。', exPinyin: 'Tāmen yǒu liǎng ge háizi.', exPt: 'Eles têm dois filhos.' },
  { id: 206, hanzi: '男人', pinyin: 'nánrén', pt: 'homem', theme: 'familia', level: 2, ex: '那个男人是医生。', exPinyin: 'Nàge nánrén shì yīshēng.', exPt: 'Aquele homem é médico.' },
  { id: 207, hanzi: '女人', pinyin: 'nǚrén', pt: 'mulher', theme: 'familia', level: 2, ex: '这个女人是老师。', exPinyin: 'Zhège nǚrén shì lǎoshī.', exPt: 'Esta mulher é professora.' },
  { id: 208, hanzi: '大家', pinyin: 'dàjiā', pt: 'todos (o pessoal)', theme: 'familia', level: 2, ex: '大家好！', exPinyin: 'Dàjiā hǎo!', exPt: 'Olá a todos!' },

  // Comida e bebida
  { id: 209, hanzi: '鸡蛋', pinyin: 'jīdàn', pt: 'ovo', theme: 'comida', level: 2, ex: '我早上吃两个鸡蛋。', exPinyin: 'Wǒ zǎoshang chī liǎng ge jīdàn.', exPt: 'De manhã eu como dois ovos.' },
  { id: 210, hanzi: '牛奶', pinyin: 'niúnǎi', pt: 'leite', theme: 'comida', level: 2, ex: '孩子喜欢喝牛奶。', exPinyin: 'Háizi xǐhuan hē niúnǎi.', exPt: 'A criança gosta de beber leite.' },
  { id: 211, hanzi: '鱼', pinyin: 'yú', pt: 'peixe', theme: 'comida', level: 2, ex: '这个鱼很好吃。', exPinyin: 'Zhège yú hěn hǎochī.', exPt: 'Este peixe está gostoso.' },
  { id: 212, hanzi: '羊肉', pinyin: 'yángròu', pt: 'carne de carneiro', theme: 'comida', level: 2, ex: '我喜欢吃羊肉。', exPinyin: 'Wǒ xǐhuan chī yángròu.', exPt: 'Eu gosto de carne de carneiro.' },
  { id: 213, hanzi: '西瓜', pinyin: 'xīguā', pt: 'melancia', theme: 'comida', level: 2, ex: '夏天我爱吃西瓜。', exPinyin: 'Xiàtiān wǒ ài chī xīguā.', exPt: 'No verão eu adoro melancia.' },
  { id: 214, hanzi: '咖啡', pinyin: 'kāfēi', pt: 'café', theme: 'comida', level: 2, ex: '我早上喝咖啡。', exPinyin: 'Wǒ zǎoshang hē kāfēi.', exPt: 'De manhã eu tomo café.' },
  { id: 215, hanzi: '面条', pinyin: 'miàntiáo', pt: 'macarrão / talharim', theme: 'comida', level: 2, ex: '中午我吃面条。', exPinyin: 'Zhōngwǔ wǒ chī miàntiáo.', exPt: 'Ao meio-dia eu como macarrão.' },
  { id: 216, hanzi: '好吃', pinyin: 'hǎochī', pt: 'gostoso (de comer)', theme: 'comida', level: 2, ex: '这个菜真好吃。', exPinyin: 'Zhège cài zhēn hǎochī.', exPt: 'Este prato é mesmo gostoso.' },

  // Verbos comuns
  { id: 217, hanzi: '知道', pinyin: 'zhīdào', pt: 'saber (de algo)', theme: 'verbos', level: 2, ex: '我不知道他的名字。', exPinyin: 'Wǒ bù zhīdào tā de míngzi.', exPt: 'Eu não sei o nome dele.' },
  { id: 218, hanzi: '觉得', pinyin: 'juéde', pt: 'achar / sentir', theme: 'verbos', level: 2, ex: '我觉得汉语很难。', exPinyin: 'Wǒ juéde Hànyǔ hěn nán.', exPt: 'Eu acho o chinês difícil.' },
  { id: 219, hanzi: '希望', pinyin: 'xīwàng', pt: 'esperar / desejar', theme: 'verbos', level: 2, ex: '我希望明天不下雨。', exPinyin: 'Wǒ xīwàng míngtiān bú xià yǔ.', exPt: 'Espero que amanhã não chova.' },
  { id: 220, hanzi: '介绍', pinyin: 'jièshào', pt: 'apresentar', theme: 'verbos', level: 2, ex: '我来介绍一下。', exPinyin: 'Wǒ lái jièshào yíxià.', exPt: 'Deixe-me fazer as apresentações.' },
  { id: 221, hanzi: '帮助', pinyin: 'bāngzhù', pt: 'ajudar / ajuda', theme: 'verbos', level: 2, ex: '谢谢你的帮助。', exPinyin: 'Xièxie nǐ de bāngzhù.', exPt: 'Obrigado pela sua ajuda.' },
  { id: 222, hanzi: '找', pinyin: 'zhǎo', pt: 'procurar', theme: 'verbos', level: 2, ex: '我在找我的手机。', exPinyin: 'Wǒ zài zhǎo wǒ de shǒujī.', exPt: 'Estou procurando meu celular.' },
  { id: 223, hanzi: '给', pinyin: 'gěi', pt: 'dar / para', theme: 'verbos', level: 2, ex: '请给我一杯水。', exPinyin: 'Qǐng gěi wǒ yì bēi shuǐ.', exPt: 'Por favor, me dê um copo de água.' },
  { id: 224, hanzi: '等', pinyin: 'děng', pt: 'esperar / aguardar', theme: 'verbos', level: 2, ex: '请等一下。', exPinyin: 'Qǐng děng yíxià.', exPt: 'Espere um momento, por favor.' },
  { id: 225, hanzi: '走', pinyin: 'zǒu', pt: 'andar / ir embora', theme: 'verbos', level: 2, ex: '我们走吧。', exPinyin: 'Wǒmen zǒu ba.', exPt: 'Vamos embora.' },
  { id: 226, hanzi: '起床', pinyin: 'qǐchuáng', pt: 'levantar da cama', theme: 'verbos', level: 2, ex: '我每天七点起床。', exPinyin: 'Wǒ měitiān qī diǎn qǐchuáng.', exPt: 'Eu me levanto às sete todos os dias.' },
  { id: 227, hanzi: '运动', pinyin: 'yùndòng', pt: 'fazer esporte / exercício', theme: 'verbos', level: 2, ex: '我喜欢运动。', exPinyin: 'Wǒ xǐhuan yùndòng.', exPt: 'Eu gosto de praticar esportes.' },
  { id: 228, hanzi: '跑步', pinyin: 'pǎobù', pt: 'correr', theme: 'verbos', level: 2, ex: '我早上去跑步。', exPinyin: 'Wǒ zǎoshang qù pǎobù.', exPt: 'De manhã eu vou correr.' },
  { id: 229, hanzi: '游泳', pinyin: 'yóuyǒng', pt: 'nadar', theme: 'verbos', level: 2, ex: '夏天我喜欢游泳。', exPinyin: 'Xiàtiān wǒ xǐhuan yóuyǒng.', exPt: 'No verão eu gosto de nadar.' },
  { id: 230, hanzi: '让', pinyin: 'ràng', pt: 'deixar / fazer com que', theme: 'verbos', level: 2, ex: '妈妈让我学习。', exPinyin: 'Māma ràng wǒ xuéxí.', exPt: 'A mamãe me manda estudar.' },

  // Lugares e objetos
  { id: 231, hanzi: '房间', pinyin: 'fángjiān', pt: 'quarto / cômodo', theme: 'lugares', level: 2, ex: '我的房间很小。', exPinyin: 'Wǒ de fángjiān hěn xiǎo.', exPt: 'Meu quarto é pequeno.' },
  { id: 232, hanzi: '公司', pinyin: 'gōngsī', pt: 'empresa', theme: 'lugares', level: 2, ex: '他在大公司工作。', exPinyin: 'Tā zài dà gōngsī gōngzuò.', exPt: 'Ele trabalha numa empresa grande.' },
  { id: 233, hanzi: '教室', pinyin: 'jiàoshì', pt: 'sala de aula', theme: 'lugares', level: 2, ex: '教室里有很多学生。', exPinyin: 'Jiàoshì lǐ yǒu hěn duō xuésheng.', exPt: 'Há muitos alunos na sala de aula.' },
  { id: 234, hanzi: '路', pinyin: 'lù', pt: 'rua / caminho', theme: 'lugares', level: 2, ex: '这条路很长。', exPinyin: 'Zhè tiáo lù hěn cháng.', exPt: 'Esta rua é muito comprida.' },
  { id: 235, hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', pt: 'ônibus', theme: 'lugares', level: 2, ex: '我坐公共汽车上班。', exPinyin: 'Wǒ zuò gōnggòng qìchē shàngbān.', exPt: 'Eu vou ao trabalho de ônibus.' },
  { id: 236, hanzi: '手机', pinyin: 'shǒujī', pt: 'celular', theme: 'objetos', level: 2, ex: '这是我的新手机。', exPinyin: 'Zhè shì wǒ de xīn shǒujī.', exPt: 'Este é o meu celular novo.' },
  { id: 237, hanzi: '票', pinyin: 'piào', pt: 'bilhete / ingresso', theme: 'objetos', level: 2, ex: '我买了两张电影票。', exPinyin: 'Wǒ mǎi le liǎng zhāng diànyǐng piào.', exPt: 'Comprei dois ingressos de cinema.' },
  { id: 238, hanzi: '报纸', pinyin: 'bàozhǐ', pt: 'jornal', theme: 'objetos', level: 2, ex: '爸爸早上看报纸。', exPinyin: 'Bàba zǎoshang kàn bàozhǐ.', exPt: 'O papai lê o jornal de manhã.' },
  { id: 239, hanzi: '颜色', pinyin: 'yánsè', pt: 'cor', theme: 'objetos', level: 2, ex: '你喜欢什么颜色？', exPinyin: 'Nǐ xǐhuan shénme yánsè?', exPt: 'De que cor você gosta?' },
  { id: 240, hanzi: '药', pinyin: 'yào', pt: 'remédio', theme: 'objetos', level: 2, ex: '生病了要吃药。', exPinyin: 'Shēngbìng le yào chī yào.', exPt: 'Quando se fica doente, é preciso tomar remédio.' },

  // Tempo e clima
  { id: 241, hanzi: '早上', pinyin: 'zǎoshang', pt: 'manhã (cedo)', theme: 'tempo', level: 2, ex: '早上好！', exPinyin: 'Zǎoshang hǎo!', exPt: 'Bom dia!' },
  { id: 242, hanzi: '晚上', pinyin: 'wǎnshang', pt: 'noite', theme: 'tempo', level: 2, ex: '晚上我在家。', exPinyin: 'Wǎnshang wǒ zài jiā.', exPt: 'À noite eu fico em casa.' },
  { id: 243, hanzi: '小时', pinyin: 'xiǎoshí', pt: 'hora (duração)', theme: 'tempo', level: 2, ex: '我学了两个小时。', exPinyin: 'Wǒ xué le liǎng ge xiǎoshí.', exPt: 'Eu estudei duas horas.' },
  { id: 244, hanzi: '时间', pinyin: 'shíjiān', pt: 'tempo (período)', theme: 'tempo', level: 2, ex: '我没有时间。', exPinyin: 'Wǒ méiyǒu shíjiān.', exPt: 'Eu não tenho tempo.' },
  { id: 245, hanzi: '号', pinyin: 'hào', pt: 'dia (do mês) / número', theme: 'tempo', level: 2, ex: '今天是几号？', exPinyin: 'Jīntiān shì jǐ hào?', exPt: 'Que dia é hoje?' },
  { id: 246, hanzi: '去年', pinyin: 'qùnián', pt: 'ano passado', theme: 'tempo', level: 2, ex: '我去年去了中国。', exPinyin: 'Wǒ qùnián qù le Zhōngguó.', exPt: 'Ano passado eu fui à China.' },
  { id: 247, hanzi: '雪', pinyin: 'xuě', pt: 'neve', theme: 'tempo', level: 2, ex: '冬天会下雪。', exPinyin: 'Dōngtiān huì xià xuě.', exPt: 'No inverno neva.' },
  { id: 248, hanzi: '晴', pinyin: 'qíng', pt: 'ensolarado / limpo', theme: 'tempo', level: 2, ex: '今天天气很晴。', exPinyin: 'Jīntiān tiānqì hěn qíng.', exPt: 'Hoje o céu está limpo.' },

  // Adjetivos
  { id: 249, hanzi: '累', pinyin: 'lèi', pt: 'cansado', theme: 'adjetivos', level: 2, ex: '我今天很累。', exPinyin: 'Wǒ jīntiān hěn lèi.', exPt: 'Hoje eu estou cansado.' },
  { id: 250, hanzi: '忙', pinyin: 'máng', pt: 'ocupado', theme: 'adjetivos', level: 2, ex: '他工作很忙。', exPinyin: 'Tā gōngzuò hěn máng.', exPt: 'Ele está muito ocupado no trabalho.' },
  { id: 251, hanzi: '快', pinyin: 'kuài', pt: 'rápido', theme: 'adjetivos', level: 2, ex: '他走得很快。', exPinyin: 'Tā zǒu de hěn kuài.', exPt: 'Ele anda muito rápido.' },
  { id: 252, hanzi: '慢', pinyin: 'màn', pt: 'lento / devagar', theme: 'adjetivos', level: 2, ex: '请说慢一点。', exPinyin: 'Qǐng shuō màn yìdiǎn.', exPt: 'Por favor, fale mais devagar.' },
  { id: 253, hanzi: '长', pinyin: 'cháng', pt: 'comprido / longo', theme: 'adjetivos', level: 2, ex: '这条路很长。', exPinyin: 'Zhè tiáo lù hěn cháng.', exPt: 'Esta estrada é longa.' },
  { id: 254, hanzi: '高', pinyin: 'gāo', pt: 'alto', theme: 'adjetivos', level: 2, ex: '他个子很高。', exPinyin: 'Tā gèzi hěn gāo.', exPt: 'Ele é muito alto.' },
  { id: 255, hanzi: '新', pinyin: 'xīn', pt: 'novo', theme: 'adjetivos', level: 2, ex: '这是我的新衣服。', exPinyin: 'Zhè shì wǒ de xīn yīfu.', exPt: 'Esta é a minha roupa nova.' },
  { id: 256, hanzi: '贵', pinyin: 'guì', pt: 'caro', theme: 'adjetivos', level: 2, ex: '这个手机太贵了。', exPinyin: 'Zhège shǒujī tài guì le.', exPt: 'Este celular é caro demais.' },
  { id: 257, hanzi: '便宜', pinyin: 'piányi', pt: 'barato', theme: 'adjetivos', level: 2, ex: '这件衣服很便宜。', exPinyin: 'Zhè jiàn yīfu hěn piányi.', exPt: 'Esta roupa é barata.' },
  { id: 258, hanzi: '远', pinyin: 'yuǎn', pt: 'longe', theme: 'adjetivos', level: 2, ex: '学校离我家很远。', exPinyin: 'Xuéxiào lí wǒ jiā hěn yuǎn.', exPt: 'A escola fica longe da minha casa.' },
  { id: 259, hanzi: '近', pinyin: 'jìn', pt: 'perto', theme: 'adjetivos', level: 2, ex: '商店离这儿很近。', exPinyin: 'Shāngdiàn lí zhèr hěn jìn.', exPt: 'A loja fica perto daqui.' },
  { id: 260, hanzi: '对', pinyin: 'duì', pt: 'certo / correto', theme: 'adjetivos', level: 2, ex: '你说得对。', exPinyin: 'Nǐ shuō de duì.', exPt: 'Você tem razão.' },
  { id: 261, hanzi: '错', pinyin: 'cuò', pt: 'errado', theme: 'adjetivos', level: 2, ex: '这个字写错了。', exPinyin: 'Zhège zì xiě cuò le.', exPt: 'Este caractere foi escrito errado.' },

  // Gramática, perguntas e advérbios
  { id: 262, hanzi: '为什么', pinyin: 'wèishénme', pt: 'por que', theme: 'pronomes', level: 2, ex: '你为什么不来？', exPinyin: 'Nǐ wèishénme bù lái?', exPt: 'Por que você não vem?' },
  { id: 263, hanzi: '因为', pinyin: 'yīnwèi', pt: 'porque', theme: 'gramatica', level: 2, ex: '我没来，因为我很忙。', exPinyin: 'Wǒ méi lái, yīnwèi wǒ hěn máng.', exPt: 'Eu não vim porque estava ocupado.' },
  { id: 264, hanzi: '所以', pinyin: 'suǒyǐ', pt: 'por isso / então', theme: 'gramatica', level: 2, ex: '下雨了，所以我们不去。', exPinyin: 'Xià yǔ le, suǒyǐ wǒmen bú qù.', exPt: 'Começou a chover, por isso não vamos.' },
  { id: 265, hanzi: '但是', pinyin: 'dànshì', pt: 'mas', theme: 'gramatica', level: 2, ex: '我想去，但是没有时间。', exPinyin: 'Wǒ xiǎng qù, dànshì méiyǒu shíjiān.', exPt: 'Eu quero ir, mas não tenho tempo.' },
  { id: 266, hanzi: '还', pinyin: 'hái', pt: 'ainda / também', theme: 'gramatica', level: 2, ex: '我还想喝一杯。', exPinyin: 'Wǒ hái xiǎng hē yì bēi.', exPt: 'Eu ainda quero beber mais um copo.' },
  { id: 267, hanzi: '也', pinyin: 'yě', pt: 'também', theme: 'gramatica', level: 2, ex: '我也是学生。', exPinyin: 'Wǒ yě shì xuésheng.', exPt: 'Eu também sou estudante.' },
  { id: 268, hanzi: '真', pinyin: 'zhēn', pt: 'realmente / de verdade', theme: 'gramatica', level: 2, ex: '今天真冷。', exPinyin: 'Jīntiān zhēn lěng.', exPt: 'Hoje está realmente frio.' },
  { id: 269, hanzi: '非常', pinyin: 'fēicháng', pt: 'extremamente', theme: 'gramatica', level: 2, ex: '这个菜非常好吃。', exPinyin: 'Zhège cài fēicháng hǎochī.', exPt: 'Este prato é extremamente gostoso.' },
  { id: 270, hanzi: '最', pinyin: 'zuì', pt: 'o mais (superlativo)', theme: 'gramatica', level: 2, ex: '他是我最好的朋友。', exPinyin: 'Tā shì wǒ zuì hǎo de péngyou.', exPt: 'Ele é o meu melhor amigo.' },
  { id: 271, hanzi: '比', pinyin: 'bǐ', pt: 'comparado a / do que', theme: 'gramatica', level: 2, ex: '今天比昨天热。', exPinyin: 'Jīntiān bǐ zuótiān rè.', exPt: 'Hoje está mais quente do que ontem.' },
  { id: 272, hanzi: '别', pinyin: 'bié', pt: 'não (imperativo)', theme: 'gramatica', level: 2, ex: '别走，请等我。', exPinyin: 'Bié zǒu, qǐng děng wǒ.', exPt: 'Não vá, por favor me espere.' },
  { id: 273, hanzi: '每', pinyin: 'měi', pt: 'cada / todo', theme: 'gramatica', level: 2, ex: '我每天学习汉语。', exPinyin: 'Wǒ měitiān xuéxí Hànyǔ.', exPt: 'Eu estudo chinês todos os dias.' },
  { id: 274, hanzi: '两', pinyin: 'liǎng', pt: 'dois (quantidade)', theme: 'numeros', level: 2, ex: '我要两杯咖啡。', exPinyin: 'Wǒ yào liǎng bēi kāfēi.', exPt: 'Eu quero dois cafés.' },
  { id: 275, hanzi: '百', pinyin: 'bǎi', pt: 'cem', theme: 'numeros', level: 2, ex: '这本书一百块。', exPinyin: 'Zhè běn shū yìbǎi kuài.', exPt: 'Este livro custa cem yuans.' },
  { id: 276, hanzi: '千', pinyin: 'qiān', pt: 'mil', theme: 'numeros', level: 2, ex: '这个手机两千块。', exPinyin: 'Zhège shǒujī liǎngqiān kuài.', exPt: 'Este celular custa dois mil yuans.' },
  { id: 277, hanzi: '第一', pinyin: 'dìyī', pt: 'primeiro', theme: 'numeros', level: 2, ex: '他是第一名。', exPinyin: 'Tā shì dìyī míng.', exPt: 'Ele ficou em primeiro lugar.' },
];

/* Os quatro tons + tom neutro, com explicações em português. */
const TONES = [
  {
    n: 1, nome: 'Primeiro tom (阴平)', marca: 'ā / mā', cor: '#ef4444',
    desc: 'Tom alto e constante. A voz fica esticada no agudo, sem subir nem descer — como uma nota musical sustentada.',
    dica: 'Imagine que está cantando uma nota longa e estável: "māaaa".',
    exemplo: { hanzi: '妈', pinyin: 'mā', pt: 'mãe' },
  },
  {
    n: 2, nome: 'Segundo tom (阳平)', marca: 'á / má', cor: '#f59e0b',
    desc: 'Tom ascendente. A voz sobe do médio para o agudo, como quando fazemos uma pergunta de surpresa em português: "Quê?".',
    dica: 'É a entonação de quem pergunta "Hã?" — sobe no final.',
    exemplo: { hanzi: '麻', pinyin: 'má', pt: 'cânhamo / dormente' },
  },
  {
    n: 3, nome: 'Terceiro tom (上声)', marca: 'ǎ / mǎ', cor: '#22c55e',
    desc: 'Tom descendente-ascendente. A voz desce até o grave e depois sobe, formando um "vale". Em fala rápida, muitas vezes só desce (meio-terceiro tom).',
    dica: 'Pense em um "hmm?" pensativo que desce e volta a subir.',
    exemplo: { hanzi: '马', pinyin: 'mǎ', pt: 'cavalo' },
  },
  {
    n: 4, nome: 'Quarto tom (去声)', marca: 'à / mà', cor: '#3b82f6',
    desc: 'Tom descendente. A voz cai com firmeza do agudo para o grave, como uma ordem ou um "Não!" categórico.',
    dica: 'É o tom de quem dá uma ordem curta e firme: "Pare!".',
    exemplo: { hanzi: '骂', pinyin: 'mà', pt: 'xingar / repreender' },
  },
  {
    n: 5, nome: 'Tom neutro (轻声)', marca: 'a / ma', cor: '#9ca3af',
    desc: 'Sílaba curta, leve e sem tom marcado. Costuma aparecer em partículas (吗, 呢, 了) e na segunda sílaba de palavras como 妈妈, 谢谢.',
    dica: 'Pronuncie rápido e relaxado, "engolindo" um pouco a sílaba.',
    exemplo: { hanzi: '吗', pinyin: 'ma', pt: '(partícula de pergunta)' },
  },
];

/* Radicais e componentes básicos dos caracteres chineses. */
const RADICALS = [
  { radical: '人 (亻)', pinyin: 'rén', sentido: 'pessoa', desc: 'Aparece em caracteres ligados a pessoas e ações humanas.', exemplos: '你 (você), 他 (ele), 们 (plural de pessoas)' },
  { radical: '口', pinyin: 'kǒu', sentido: 'boca', desc: 'Relaciona-se a falar, comer e sons.', exemplos: '吃 (comer), 喝 (beber), 叫 (chamar)' },
  { radical: '女', pinyin: 'nǚ', sentido: 'mulher', desc: 'Presente em caracteres ligados a mulheres e família.', exemplos: '妈 (mãe), 好 (bom), 她 (ela)' },
  { radical: '水 (氵)', pinyin: 'shuǐ', sentido: 'água', desc: 'A forma 氵(três gotas) indica relação com líquidos.', exemplos: '河 (rio), 喝… 茶, 游 (nadar)' },
  { radical: '木', pinyin: 'mù', sentido: 'árvore / madeira', desc: 'Caracteres de plantas e objetos de madeira.', exemplos: '桌 (mesa), 椅 (cadeira), 林 (bosque)' },
  { radical: '日', pinyin: 'rì', sentido: 'sol / dia', desc: 'Liga-se a tempo, luz e dias.', exemplos: '明 (claro/amanhã), 时 (tempo), 星 (estrela)' },
  { radical: '月', pinyin: 'yuè', sentido: 'lua / mês (e carne 肉)', desc: 'Indica tempo (mês) ou, como 肉, partes do corpo.', exemplos: '朋 (amigo), 期 (período), 服 (roupa)' },
  { radical: '心 (忄)', pinyin: 'xīn', sentido: 'coração', desc: 'Emoções e sentimentos. A forma 忄 fica à esquerda.', exemplos: '想 (pensar), 爱 (amar), 忙 (ocupado)' },
  { radical: '手 (扌)', pinyin: 'shǒu', sentido: 'mão', desc: 'A forma 扌 indica ações feitas com as mãos.', exemplos: '打 (bater/fazer), 找 (procurar), 拿 (pegar)' },
  { radical: '言 (讠)', pinyin: 'yán', sentido: 'fala / palavra', desc: 'Caracteres ligados a falar e linguagem.', exemplos: '说 (falar), 请 (por favor), 谢 (agradecer)' },
  { radical: '食 (饣)', pinyin: 'shí', sentido: 'comida', desc: 'Relaciona-se a comer e alimentos.', exemplos: '饭 (refeição), 饿 (faminto), 馆 (restaurante)' },
  { radical: '钅(金)', pinyin: 'jīn', sentido: 'metal / ouro', desc: 'Metais e objetos de metal.', exemplos: '钱 (dinheiro), 钟 (sino/relógio), 银 (prata)' },
];

window.APP_DATA = { THEMES, VOCAB, TONES, RADICALS };
