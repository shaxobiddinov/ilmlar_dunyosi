import "./Header.scss";
import HeaderAPi from './Header';

function Header() {

    return (
        <div className='header'>
            {HeaderAPi.map((headerAPi) => (
                <div className="header-box" key={headerAPi.id}>
                    
                    {headerAPi.HeaderApiText.map((textItem) => {
                        // const phoneRegex = /\+?\d[\d\s()\-]+/; 
                        // const phoneMatch = textItem.btn.match(phoneRegex);
                        // const phone = phoneMatch ? phoneMatch[0].replace(/\s/g, "") : "";

                        // const textWithoutPhone = textItem.btn.replace(phoneRegex, "").trim();

                        return (
                            <div className="header-text" key={textItem.id} data-aos="fade-right">
                                <h1>{textItem.text}</h1>
                                <p>{textItem.desc}</p>
                                <div className="browse-all-box-info">
                            
                            {textItem.btn}
                                </div>
                            </div>
                        )
                    })}

                    {headerAPi.HeaderApiImg.map((imgItem) => (
                        <div className="header-img" key={imgItem.id} data-aos="fade-left">
                            <img src={imgItem.img} alt="" />
                        </div>
                    ))}

                </div>
            ))}
        </div>
    )
}

export default Header;
