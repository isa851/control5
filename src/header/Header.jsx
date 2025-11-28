import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import "./header.scss";

const Header = () => {
    const { pathname } = useLocation();
    const lineRef = useRef(null);
    const linkRefs = useRef([]);

    useEffect(() => {
        const activeIndex = pathname === "/" ? 0 : 1;
        const activeLink = linkRefs.current[activeIndex];

        lineRef.current.style.width = `${activeLink.offsetWidth}px`;
        lineRef.current.style.left = `${activeLink.offsetLeft}px`;
    }, [pathname]);

    return (
        <div className="header">
            <div className="header_links">
                {["/", "/about"].map((path, i) => (
                    <Link
                        key={path}
                        ref={(el) => (linkRefs.current[i] = el)}
                        className="header_link"
                        to={path}
                    >
                        {i === 0 ? "Task Manager" : "О приложении"}
                    </Link>
                ))}

                <div ref={lineRef} className="header_line"></div>
            </div>
        </div>
    );
};

export default Header;
