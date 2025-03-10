'use client'
import { useEffect, useState } from "react";
import FlipBook from './pdfFlipbook/pdfFlipbook';

interface StrategysBodyProps {
    pdfURl: string;
}

const StructurePdf: React.FC<StrategysBodyProps> = ({pdfURl}) => {
    const [bookHeight, setBookHeight] = useState<number>(500);
    

    useEffect(() => {
        if (window.innerWidth < 768) {
            setBookHeight(300);
        }
    }, []);

    return (
        <>
            <FlipBook pdfURL={pdfURl} height={bookHeight} />
        </>
    )
}

export default StructurePdf