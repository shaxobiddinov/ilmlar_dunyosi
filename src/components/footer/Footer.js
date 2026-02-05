import { Link } from "react-router-dom"
import Graduated from "../../assets/icon/Footer/GraduationCap.png"
import Facebok from "../../assets/icon/Footer/Facebok.png"
import Instagram from "../../assets/icon/Footer/Instragarm.png"
import Linkedin from "../../assets/icon/Footer/Linkedin.png"
import Twitter from "../../assets/icon/Footer/Twitter.png"
import YouTube from "../../assets/icon/Footer/YouTube.png"
import apple from "../../assets/icon/Footer/apple1.png"
import PlayMarket from "../../assets/icon/Footer/PlayMarket.png"


const FooterApi = [
    {
        id: 0,
        CallToAction: [
            {
                id: 0,
                title: "Dunyo bo'ylab 67,1 ming talaba bilan o'rganishni boshlang.",
                CallToAction: [
                    {
                        id: 0,  
                        BtnText: "Oilaga qo'shiling"
                    },
                    {
                        id: 1,
                        BtnText: " kurslarni ko'rib chiqing"
                    }
                ],
                CallFunFact: [
                    {
                        id: 0,
                        Count: "6,3 ming",
                        CourseText: "Onlayn kurslar"
                    },
                    {
                        id: 1,
                        Count: "26 ming",
                        CourseText: "Sertifikatlangan o'qituvchi"
                    },
                    {
                        id: 2,
                        Count: "99%",
                        CourseText: "Muvaffaqiyat darajasi"
                    },
                ],
                Footer: [
                    {
                        id: 0,
                        Edugared: [
                            {
                                id: 0,
                                edugaredLogo: Graduated,
                                edugaredText: 'IDM.UZ',
                                edugaredAllquam: "Aliquam rhoncus ligula est, non pulvinar elit convallis nec. Donec mattis odio at.",
                                SocialMedia: [
                                    {
                                        id: 0,
                                        icon: Facebok
                                    },
                                    {
                                        id: 1,
                                        icon: Instagram
                                    },
                                    {
                                        id: 2,
                                        icon: Linkedin
                                    },
                                    {
                                        id: 3,
                                        icon: Twitter
                                    },
                                    {
                                        id: 4,
                                        icon: YouTube
                                    },
                                ]
                            }
                        ],
                        FooterApiText: [
                            {
                                id: 0,
                                title: "Top 4 toifasi",
                                Text: [
                                    {
                                        id: 0,
                                        text: "Rivojlanish"
                                    },
                                    {
                                        id: 1,
                                        text: "Moliya va buxgalteriya"
                                    },
                                    {
                                        id: 2,
                                        text: "Dizayn"
                                    },

                                    {
                                        id: 3,
                                        text: "Biznes"
                                    },
                                ]
                            },
                            {
                                id: 1,
                                title: "Tez havolalar",
                                Text: [
                                    {
                                        id: 0,
                                        text: "Haqida"
                                    },
                                    {
                                        id: 1,
                                        text: "O'qituvchi bo'ling"
                                    },
                                    {
                                        id: 2,
                                        text: "Aloqa"
                                    },

                                    {
                                        id: 3,
                                        text: "Karyera"
                                    },
                                ]
                            },
                            {
                                id: 2,
                                title: "Qo'llab-quvvatlash",
                                Text: [
                                    {
                                        id: 0,
                                        text: "Yordam markazi"
                                    },
                                    {
                                        id: 1,
                                        text: "Tez-tez so'raladigan savollar"
                                    },
                                    {
                                        id: 2,
                                        text: "Shartlar va shartlar"
                                    },

                                    {
                                        id: 3,
                                        text: "Maxfiylik siyosati"
                                    },
                                ]
                            },
                        ],
                        FooterDownload: [
                            {
                                id: 0,
                                title: "Ilovamizni yuklab oling",
                                Apple: [
                                    {
                                        id: 0,
                                        icon: apple,
                                        Titletext: "Hozir yuklab oling",
                                        DownloadText: "App Store"

                                    },
                                    {
                                        id: 1,
                                        icon: PlayMarket,
                                        Titletext: "Hozir yuklab oling",
                                        DownloadText: "Play Store"

                                    }
                                ],


                            }
                        ]
                    }
                ]
            }
        ]
    }
]
export default FooterApi