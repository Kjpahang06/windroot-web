// One wind for the whole site. The compass turns it; leaves, grass, arrows and fire all ask it where to go.
// Directions count clockwise from north, eight of them, and say where the wind blows TO.
export const names = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'] as const;

class Wind {
	dir = $state(2);
	name = $derived(names[this.dir]);
	x = $derived(Math.round(Math.sin((this.dir * Math.PI) / 4) * 1000) / 1000);
	y = $derived(Math.round(-Math.cos((this.dir * Math.PI) / 4) * 1000) / 1000);
	turned = $state(0); // how often someone has turned it

	turn(to: number) {
		const next = ((Math.round(to) % 8) + 8) % 8;
		if (next === this.dir) return;
		this.dir = next;
		this.turned++;
	}
}
export const wind = new Wind();
