import { useState, useEffect, useRef, type FC } from "react";

import { Button, VariantType } from "./ui/Button";

interface ExpandableProps {
    text: string
}

const Expandable: FC<ExpandableProps> = ({ text }) => {
    const [expanded, setExpanded] = useState(false);
    const [isPerm, setIsPerm] = useState(true);
    const textRef = useRef<HTMLParagraphElement | null>(null);
    const maxHeight = 48;

    useEffect(() => {
        const checkForOverflow = () => {
            if (textRef.current && textRef.current.scrollHeight > maxHeight) {
                console.log(textRef.current.scrollHeight)
                console.log(`text:${text.slice(0, 25)}`)
                setExpanded(false);
                setIsPerm(false);
            }
        }

        window.addEventListener('resize', checkForOverflow);
        checkForOverflow();

        return () => {
            window.removeEventListener('resize', checkForOverflow);
        }
    }, []);

    return (
        <div>
            <p ref={textRef} className={expanded ? '' : 'max-h-20 h-12 text-ellipsis overflow-y-hidden'}>{text}</p>
            {
                !isPerm ? (
                    <div className="flex flex-col items-center text-center md:text-start">
                        <Button variant={VariantType.Text} onPress={() => setExpanded(!expanded)} className="mt-1.5 text-sm text-blue-600 dark:text-blue-100 opacity-85 hover:underline">
                            {expanded ? 'Show less' : 'Show more'}
                        </Button>
                    </div>
                ) : null
            }
        </div>
    );
}

export default Expandable;