import { useEffect, useState } from 'react'
import './otr.css'

const OneRock = ({ x, y, count, deg }) => {
    const [pressed, setPressed] = useState(false)
    return (
        <div
            id={'otr' + count}
            className="onerock"
            style={{
                left: x + '%',
                top: y + '%',
                zIndex: count,
                transform:
                    'rotate3d(0,0,1,' +
                    deg +
                    'deg) translate3d(-50%,-50%,0)' +
                    (pressed ? ' scale3d(1.1,1.1,1)' : ''),
            }}
            onMouseDown={() => setPressed(true)}
            onTouchStart={() => setPressed(true)}
            onMouseUp={() => setPressed(false)}
            onTouchEnd={() => setPressed(false)}
            onDragEnd={() => setPressed(false)}
        >
            <img alt="" src={count === 30 ? '/ima/thirtyrock.png' : '/ima/onerock.png'} />
        </div>
    )
}

export default function OTR() {
    const [rocks, setRocks] = useState([])

    useEffect(() => {
        if (rocks.length >= 1000) return

        const delay = Math.floor(500 + Math.random() * 900)
        const timerId = window.setTimeout(() => {
            const rock = {
                x: Math.floor(Math.random() * (95 - 5 + 1)) + 5,
                y: Math.floor(Math.random() * (95 - 5 + 1)) + 5,
                deg:
                    (Math.floor(Math.random() * (35 - 5 + 1)) + 5) *
                    (Math.random() < 0.5 ? -1 : 1),
            }
            setRocks((prev) =>
                prev.length >= 1000 ? prev : [...prev, { ...rock, count: prev.length + 1 }]
            )
        }, delay)

        return () => window.clearTimeout(timerId)
    }, [rocks.length])

    return (
        <>
            <div id="cowntur">{rocks.length}</div>
            {rocks.map((rock) => (
                <OneRock key={rock.count} {...rock} />
            ))}
        </>
    )
}
