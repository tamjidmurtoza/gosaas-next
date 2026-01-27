'use client';
import { useState } from "react";
import Link from "next/link";
import { useStickyHeader } from "../../utils/hooks/useStickyHeader";
import NavList from "./NavList";
import Image from "next/image";

interface HeaderStyle2Props {
	logo: string;
	logoUrl: string;
}

const HeaderStyle2: React.FC<HeaderStyle2Props> = ({ logo, logoUrl }) => {
	const [mobileToggle, setMobileToggle] = useState<boolean>(false);
	const isSticky = useStickyHeader();

	return (
		<header
			className={`cs_site_header cs_style_1 cs_sticky_header ${isSticky}`}
		>
			<div className="cs_main_header cs_fs_18 cs_heading_color cs_medium">
				<div className="container">
					<div className="cs_main_header_in">
						<div className="cs_main_header_left">
							<Link
								className="cs_site_branding"
								href={logoUrl}
								aria-label="Home page link"
							>
								<Image src={logo} alt="Logo" height={42} width={137} />
							</Link>
							<div className="cs_main_header_center">
								<div className="cs_nav">
									<NavList
										setMobileToggle={setMobileToggle}
										mobileToggle={mobileToggle}
									/>
								</div>
							</div>
						</div>
						<div className="cs_main_header_right">
							<Link
								href="/login"
								aria-label="Sign in page link"
								className="cs_btn cs_style_1 cs_fs_16 cs_semibold cs_purple_bg cs_white_color"
							>
								<span>Sign In</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
};

export default HeaderStyle2;
