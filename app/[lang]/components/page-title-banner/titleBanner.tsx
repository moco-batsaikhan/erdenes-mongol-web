import Link from "next/link"
import Image from "next/image"


export default function TitleBanner({bgImage, title, lang}: content) {

    return (
        <>
        <div className="page-title-wrap typo-white">
                <div className="page-title-wrap-inner section-bg-img" >
                    <div className="container">
                        <div className="row text-center">
                            <div className="col-md-12">
                                <div className="page-title-inner">
                                    <div id="breadcrumb" className="breadcrumb">
                                        <Link href={`/${lang}`}>Home</Link>
                                        <span>{title}</span>
                                    </div>
                                    <h1 className="page-title mb-0">{title}</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
