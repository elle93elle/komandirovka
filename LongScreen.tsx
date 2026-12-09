import React from 'react';
import DesignScrollbar from './DesignScrollbar';
export default function LongScreen({children}){return <div className="search-screen long-flow"><div className="long-flow-scroll" tabIndex={0}>{children}</div><DesignScrollbar target=".long-flow-scroll" style={{right:14,top:94}} height={778}/></div>}
