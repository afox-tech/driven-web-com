export function getTimeAgo(timestamp: string): string {
    const now = new Date();
    const postDate = new Date(timestamp);
    const diff = Math.floor((now.getTime() - postDate.getTime()) / 1000); // in seconds

    if (diff < 60) {
        return `${diff} s`;
    }
    const min = Math.floor(diff / 60);
    if (min < 60) {
        return `${min} min`;
    }
    const hr = Math.floor(min / 60);
    if (hr < 24) {
        return `${hr} hr`;
    }
    const day = Math.floor(hr / 24);
    if (day < 30) {
        return `${day} d`;
    }
    const mo = Math.floor(day / 30);
    if (mo < 12) {
        return `${mo} mo`;
    }
    const yr = Math.floor(mo / 12);
    return `${yr} yr`;
}
