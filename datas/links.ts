const email = "anthony.rolland@proton.me";

const links = [
    { name: email, url: "mailto:" + email },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/anthony-rolland-info/" },
    { name: "GitHub", url: "https://github.com/anthonyroll" },
];

export const interestLinks = [
    { name: "Letterboxd", url: "https://letterboxd.com/potla/" },
    { name: "Spotify", url: "https://open.spotify.com/user/312epzesjopdjeswdfspr7e2ophq" },
];

export function getLinks() {
    return links;
}
