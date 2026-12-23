import { HorizontalScroll } from "../HorizontalScroll/HorizontalScroll";
import { DemoCard } from "./CardItem";
import styles from './style.module.scss';

const CardList = () => {
    const cardListExtension = [
        {
            url: '/assets/demo/extension-1.mp4',
            thumbnail: '/assets/demo/extension-1.png',
        },
        {
            url: '/assets/demo/extension-2.mp4',
            thumbnail: '/assets/demo/extension-2.png',
        },
        {
            url: '/assets/demo/extension-3.mp4',
            thumbnail: '/assets/demo/extension-3.png',
        },
        {
            url: '/assets/demo/extension-4.mp4',
            thumbnail: '/assets/demo/extension-4.png',
        },
        {
            url: '/assets/demo/extension-5.mp4',
            thumbnail: '/assets/demo/extension-5.png',
        }
    ]

    const cardListMobile = [
        {
            url: '/assets/demo/mobile-1.mp4',
            thumbnail: '/assets/demo/mobile-1.png',
        },
        {
            url: '/assets/demo/mobile-2.mp4',
            thumbnail: '/assets/demo/mobile-2.png',
        },
        {
            url: '/assets/demo/mobile-3.mp4',
            thumbnail: '/assets/demo/mobile-3.png',
        },
        {
            url: '/assets/demo/mobile-4.mp4',
            thumbnail: '/assets/demo/mobile-4.png',
        },
        {
            url: '/assets/demo/mobile-5.mp4',
            thumbnail: '/assets/demo/mobile-5.png',
        }
    ]
    return (
        <div className={styles.cardList}>
            <div className={styles.row}>
                <HorizontalScroll
                    speed={40}
                    direction="left"
                    infiniteLoop={true}
                    autoPlay={true}
                    pauseOnHover={true}
                    enableAnimation={false}
                    itemWidth={400}
                    itemSpacing={0}
                    enableDrag={true}
                >
                {cardListExtension.map((item, index) => (
                    <DemoCard key={index} url={item.url} thumbnail={item.thumbnail} />
                ))}
                </HorizontalScroll>
            </div>
            <div className={styles.row}>
                <HorizontalScroll
                    speed={40}
                    direction="right"
                    infiniteLoop={true}
                    autoPlay={true}
                    pauseOnHover={true}
                    enableAnimation={false}
                    itemWidth={400}
                    itemSpacing={0}
                    enableDrag={true}
                >
                {cardListMobile.map((item, index) => (
                    <DemoCard key={index} url={item.url} thumbnail={item.thumbnail} className={styles.mobileCard} />
                ))}
                </HorizontalScroll>
            </div>
        </div>
    )
}

export default CardList;