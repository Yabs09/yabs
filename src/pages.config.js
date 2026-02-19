import Home from './pages/Home';
import HTMLVersion from './pages/HTMLVersion';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "HTMLVersion": HTMLVersion,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};