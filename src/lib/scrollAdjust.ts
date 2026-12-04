export class scrollAdjust {
	containerRef?: React.RefObject<HTMLElement | null>;
	reactElement?: React.UIEvent<HTMLElement | null>;
	constructor(
		containerRef?: React.RefObject<HTMLElement | null>,
		reactElement?: React.UIEvent<HTMLElement | null>,
	) {
		this.containerRef = containerRef;
		this.reactElement = reactElement;
	}

	private isScrollInHalved(scrollElement: number, scrollHeightHalved: number) {
 			if (scrollElement < scrollHeightHalved) {
			return true;
		} else {
			return false;
		}
  }

	scrollToBottom() {
		if (this.containerRef?.current) {
			const container = this.containerRef.current;
			return container.scroll({
				top: container.scrollHeight,
				behavior: 'smooth',
			});
		}
	}

	halvedScroll() {
		if (this.reactElement) {
			const scrollElement = this.reactElement?.currentTarget.scrollTop;
			const scrollHeightHalved =
				this.reactElement?.currentTarget.clientHeight * 0.6;
			return this.isScrollInHalved(scrollElement, scrollHeightHalved)
		}
  }
}
