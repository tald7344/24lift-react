import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Logo from 'app/assets/icons/logo.png'
import AuthUserIcon from 'app/assets/icons/auth-user-icon.png'
import Cart from 'app/assets//icons/cart.png'
// import httpClient from "~/helpers/HttpClient";
import { EndPoints } from "~/constants/EndPoints";
import httpClient from "~/helpers/HttpClient";

export default function Navbar() {
    const [isSearching, setIsSearching ] = useState(false);
    const [inputSearch, setinputSearch ] = useState(false);
    const [categoryId, setCategoryId ] = useState(null);
    const [showSearchComponent, setShowSearchComponent ] = useState(false);
    const [menuItemId, setMenuItemId ] = useState(null);
    const [mobileSidebar, setMobileSidebar ] = useState(null);
    const [selectedCategoryName, setSelectedCategoryName ] = useState({});
    const overLayRef = useRef(null);
    const sideBarCloseIcon = useRef(null);

    // Example of making an API call using HttpClient
    const fetchData = async () => {
        try {
            const response = await httpClient.get(EndPoints.mainMenuAPI);
            console.log('response : ', response);
            // Handle the response
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchData();
        // httpClient.get(EndPoints.mainMenuAPI)
        //           .then(result => console.log('result menu : ', result))
        //           .catch(error => console.log('error : ', error));
        
    }, [])

    const activeSearch = async () => {
        if(!inputSearch || !categoryId) return;
        setShowSearchComponent(true)
    }

    const openNavSideBar = () => {
        overLayRef.current?.classList.add('d-none')
        mobileSidebar.current?.classList.add('active')
        sideBarCloseIcon.current?.classList.add('active')
    }

    const closeNavSideBar = () => {
        overLayRef.current?.classList.remove('d-none')
        mobileSidebar.current?.classList.remove('active')
        sideBarCloseIcon.current?.classList.remove('active')
    }

    return (
    <header id="navbar-header" className="sticky-header bg-secondary" onMouseLeave={() => setMenuItemId(null)}>
        <div className="desktop">
            <div className="center-menu py-3 px-4" onMouseEnter={() => setMenuItemId(null)}>

                <div className="d-flex align-items-center justify-content-between gap-5">
                <Link to="/">
                    <img className="responsive-logo" src={Logo} alt="24Lift Logo" />
                </Link>
                
                <div className="search w-100">
                    <div className="input-group">
                        {/* <button className="btn font-small-9-responsive gradient-red dropdown-toggle px-3 px-xl-4" type="button" data-bs-toggle="dropdown" aria-expanded="false">{{ selectedCategoryName }}</button> */}
                        <button className="btn font-small-9-responsive gradient-red dropdown-toggle px-3 px-xl-4" type="button" data-bs-toggle="dropdown" aria-expanded="false">Category Name69</button>
                        <input type="text" 
                            className="form-control" aria-label="Text input with 2 dropdown buttons" 
                            placeholder="Product Name"/>
                        <button onClick={() => activeSearch()} 
                                disabled={isSearching}
                                className="btn gradient-red font-small-9-responsive px-3 px-xl-4" 
                                type="button" id="inputGroupFileAddon04">
                            {!isSearching ? (<span>Search</span>) : (<span v-else><i className="fa fa-spinner fa-spin fa-lg px-3"></i></span>)}
                        </button>
                    </div>
                    </div>    

                <div className="d-flex align-items-center gap-lg-3 gap-md-2">
                    {/* <a href="#" className="header-item font-larger-24-responsive gap-2 gap-lg-3 text-white cursor-pointer">
                        <span v-if="$i18n.locale == 'ar'" data-lang="en" onClick={() => changeLanguage()}>EN</span>
                        <span v-if="$i18n.locale == 'en'" data-lang="ar" onClick={() => changeLanguage()}>AR</span>
                    </a> */}
                    <span className="vertical-line"></span>
                    
                    <a className="header-item custom-dropdown-link gap-2 gap-lg-3 py-2">
                        <img src={AuthUserIcon} alt="User Icon" />
                        <ul className="list-unstyled dropdown-items-link">
                        {/* <template v-if="auth.isAuthenticated">
                            <ClientOnly>
                            <li className="mb-1">
                                <Link to="/my-account">{{ $t('navbar.my-account') }}</Link>
                            </li>
                            <li className="mb-1">
                                <a onClick="logout">{{ $t('navbar.logout') }}</a>
                            </li>
                            </ClientOnly>
                        </template>
                        <template v-else>
                            <ClientOnly>                      
                            <!-- <li className="mb-1 border-top text-center py-1 mt-2 mb-2 border-bottom">
                                {{ $t('login') }}
                            </li> -->
                            <li className="mb-1">
                                <Link to="/auth/login">{{ $t('navbar.login') }}</Link>
                            </li>                
                            <li className="mb-1">
                                <Link to="/auth/register">{{ $t('navbar.register') }}</Link>
                            </li>
                            </ClientOnly>
                        </template> */}
                        </ul>
                    </a>
                    <span className="vertical-line"></span>
                    <Link to="/wishlist" className="header-item gap-2 gap-lg-3 text-white">
                        <i className="fa fa-heart-o fa-2x" aria-hidden="true"></i>
                    </Link>
                    <span className="vertical-line"></span>
                    <a href="#" className="header-item position-relative nav-cart custom-dropdown-link gap-2 gap-lg-3 py-2">
                        <img width="36" src={Cart} alt="Cart Icon" />
                        {/* <ClientOnly> */}
                        <div className="badge px-1">
                            {/* <span>{{ cart.totalQty }}</span> */}
                            <span>0</span>
                        </div>
                        <div className="dropdown-items-link minicart">
                            {/* <SharedCartBox /> */}
                        </div>
                        {/* </ClientOnly> */}
                    </a>
                    </div>

                </div>
            </div>
            <div className="bottom-menu py-3 px-4">
                <div className="container">
                    <div className="d-flex align-items-center justify-content-center gap-md-4">
                    {/* <template v-if="$mainMenu && $mainMenu.length > 0">
                        <template v-for="item in $mainMenu">
                        <Link v-if="!item.parentId && item.type != 'Drop Down Menu'" :to="item.pageUrl" className="header-item gap-2 gap-lg-3" @mouseenter="menuItemId = null">{{ useTranslate(item, 'name') }}</Link>
                        <a v-else-if="item.type == 'Drop Down Menu' && (item.pageUrl == '#' || String(item.pageUrl).trim() == '')" className="header-item custom-dropdown-link gap-2 gap-lg-3" @mouseenter="menuItemId = item.id;">
                            {{ useTranslate(item, 'name') }}
                        </a>
                        </template>
                    </template> */}
                    </div>
                
                </div>
            </div>
        </div>
        {/* <LazySharedDropdownItems v-if="menuItemId" :sub-menus="$mainMenu" :categories="categories" :pending="pending" :item-id="menuItemId" />  */}


        <div className="mobile d-none py-2">
            <div className="container">
                <nav>
                <div className="d-flex align-items-center gap-md-4 gap-3">
                    <svg onClick={() => openNavSideBar()} className="sidebar-toggle cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.5 5H22.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M1.5 12H22.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M1.5 19H22.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <Link to="/">
                        <img className="responsive-logo" src={Logo} alt="Logo" />
                    </Link>
                </div>
                <div className="d-flex align-items-center gap-lg-4 gap-md-3 gap-2">
                    {/* <a href="#" className="header-item text-white">
                    <span v-if="$i18n.locale == 'ar'" data-lang="en" onClick="changeLanguage($event);">EN</span>
                    <span v-if="$i18n.locale == 'en'" data-lang="ar" onClick="changeLanguage($event);">AR</span>
                    </a> */}
                    <a href="#" className="header-item text-white">
                    <i className="fa fa-search" aria-hidden="true" onClick={() => setShowSearchComponent(true)}></i>
                    </a>
                    <Link to="/wishlist" className="header-item text-white">
                    <i className="fa fa-heart-o" aria-hidden="true"></i>
                    </Link>
                    <a href="#" className="header-item position-relative nav-cart custom-dropdown-link gap-2 gap-lg-3 py-2">
                    <img width="21" src={Cart} alt="Cart Icon" />
                    {/* <ClientOnly>
                        <div className="badge px-1">
                        <span>{{ cart.totalQty }}</span>
                        </div>               
                        <div className="dropdown-items-link minicart">
                        <SharedCartBox />
                        </div>
                    </ClientOnly> */}
                    </a>
                </div>
                </nav>
            </div>
            <div ref={overLayRef} className="overlay"></div>
            <div ref={sideBarCloseIcon} onClick={() => closeNavSideBar()} className="side-bar-close-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3.39137 3.39137C3.64204 3.14078 3.98197 3 4.33642 3C4.69087 3 5.0308 3.14078 5.28147 3.39137L10.0081 8.11797L14.7347 3.39137C14.9868 3.14788 15.3244 3.01315 15.6749 3.01619C16.0254 3.01924 16.3607 3.15982 16.6085 3.40765C16.8563 3.65549 16.9969 3.99075 16.9999 4.34123C17.003 4.69171 16.8683 5.02937 16.6248 5.28147L11.8982 10.0081L16.6248 14.7347C16.8683 14.9868 17.003 15.3244 16.9999 15.6749C16.9969 16.0254 16.8563 16.3607 16.6085 16.6085C16.3607 16.8563 16.0254 16.9969 15.6749 16.9999C15.3244 17.003 14.9868 16.8683 14.7347 16.6248L10.0081 11.8982L5.28147 16.6248C5.02937 16.8683 4.69171 17.003 4.34123 16.9999C3.99075 16.9969 3.65549 16.8563 3.40765 16.6085C3.15982 16.3607 3.01924 16.0254 3.01619 15.6749C3.01315 15.3244 3.14788 14.9868 3.39137 14.7347L8.11797 10.0081L3.39137 5.28147C3.14078 5.0308 3 4.69087 3 4.33642C3 3.98197 3.14078 3.64204 3.39137 3.39137V3.39137Z"
                    fill="black" stroke="white" strokeWidth="0.2" />
                </svg>
            </div>
            <div ref={mobileSidebar} className="mobile-sidebar">
                {/* <ClientOnly>
                <div className="hello-user">
                    <div className="d-flex flex-column text-center pb-4">
                    <span className="hello font-medium-16-responsive">{{ $t('hello') }}</span>
                    <span v-if="auth.isAuthenticated && user" className="username font-large-20-responsive">{{ accountType == "Person" ? useTranslate(user, 'fullName', true, 0, true) : useTranslate(user, 'name', true, 0, true) }}</span>
                    <span v-else className="username font-large-20-responsive">{{ $t('navbar.guest') }}</span>
                    </div>
                    <div v-if="auth.isAuthenticated" className="d-flex align-items-start align-self-stretch gap-4 px-4">
                    <a onClick="logout(); closeNavSideBar()" className="btn like-btn btn-white flex-fill">{{ $t('navbar.logout') }}</a>
                    <Link onClick="closeNavSideBar" to="/my-account" className="btn like-btn btn-white flex-fill">{{ $t('navbar.my-account') }}</Link>
                    </div>
                    <div v-else className="d-flex align-items-start align-self-stretch gap-4 px-4">
                    <Link onClick="closeNavSideBar" to="/auth/login" className="btn like-btn btn-white flex-fill">{{ $t('navbar.login') }}</Link>
                    <Link onClick="closeNavSideBar" to="/auth/register" className="btn like-btn btn-white flex-fill">{{ $t('navbar.register') }}</Link>
                    </div>
                </div>
                </ClientOnly> */}
                <div className="section">
                <h2 className="font-small-12-responsive"></h2>
                <div className="group-items">
                    {/* <template v-if="$mainMenu && $mainMenu.length > 0">
                    <template v-for="item in $mainMenu" :key="item.id">
                        <Link onClick="closeNavSideBar" v-if="!item.parentId && item.type != 'Drop Down Menu'" :to="item.pageUrl" className="menu-item font-medium-14-responsive py-2">
                        <span>{{ useTranslate(item, 'name') }}</span>
                        </Link>
                        <div v-else-if="item.type == 'Drop Down Menu' && (item.pageUrl == '#' || String(item.pageUrl).trim() == '')" className="menu-item-container w-100">
                        <a className="menu-item menu-item-group d-flex justify-content-between font-medium-14-responsive py-2 mb-1">
                            {{ useTranslate(item, 'name') }}
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.1673 8.33301L10.0007 12.4997L5.83398 8.33301" stroke="grey" strokeWidth="2" stroke-miterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </a>
                        <ClientOnly>
                            <ul :className="`list-unstyled dropdown-items-link d-none mb-0 ${$i18n.locale == 'en' ? 'ms-3' : 'me-3'}`" :data-id="item.id">
                            <template v-if="!excludedIds.includes(item.id)">
                                <template v-for="subitem in $mainMenu" :key="subitem.id">
                                <li v-if="subitem.parentId == item.id" className="menu-item">
                                    <Link onClick="closeNavSideBar" :to="subitem.pageUrl" className="text-decoration-none py-2 w-100">
                                    <span>{{ useTranslate(subitem, 'name') }}</span>
                                    </Link>
                                </li>
                                </template>
                            </template>
                            <template v-else>
                                <div v-if="pending">
                                <GeneralDarkSpinner />
                                </div>
                                <template className="" v-else>
                                <template v-for="subitem in categories" :key="subitem.id">
                                    <li className="menu-item">
                                    <Link onClick="closeNavSideBar" :to="`/categories/${subitem.id}/products`" className="d-flex align-items-center gap-2 text-decoration-none py-2 w-100">
                                        <NuxtImg v-if="subitem.iconDataURL" format="avif,webp" :src="apiBase + '/' + subitem.iconDataURL" width="30" :placeholder="['30px']" />
                                        <NuxtImg v-else-if="subitem.imageDataURL" format="avif,webp" :src="apiBase + '/' + subitem.imageDataURL" width="30" :placeholder="['30px']" />
                                        <span :title="useTranslate(subitem, 'name', true, 0, true)">{{ useTranslate(subitem, 'name', true, 15, true) }}</span>
                                    </Link>
                                    </li>                          
                                </template>
                                </template>
                            </template>
                            </ul><!--.list-unstyled-->
                        </ClientOnly>  
                        </div>
                    </template>
                    </template> */}
                </div>
                </div>
            </div>
        </div>

        {/* <LazySharedSearch v-if="showSearchComponent" 
                      :isSearchingParent="isSearching" 
                      :!input_search_parent 
                      :!categoryIdParentegoryId" 
                      ="Category" 
                    ="selectedCategoryName" 
                      :productCategories="productCategories" 
                      @close-search="hideSearchComponent" /> */}
        </header>
    )
}