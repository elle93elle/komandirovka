import React,{createContext,useContext,useEffect,useRef} from 'react';
import './Notifications.css';
type NoticeState={open:boolean;unread:boolean;hasIssue:boolean;onToggle:()=>void;onRead:()=>void;onClose:()=>void;onReplace:()=>void};
export const NotificationContext=createContext<NoticeState>({open:false,unread:false,hasIssue:false,onToggle:()=>{},onRead:()=>{},onClose:()=>{},onReplace:()=>{}});
export function ProfileActions(){
 const notice=useContext(NotificationContext);
 return <div className="profile-actions"><button type="button" className="notification-trigger" data-notification-trigger aria-label="Уведомления" aria-expanded={notice.open} aria-controls={notice.open?'travel-notifications':undefined} onClick={notice.onToggle}><img src="./assets/flow/16/b6ecf.svg" width="28" height="28" alt=""/>{notice.unread&&<span className="notification-count" aria-label="1 непрочитанное уведомление">1</span>}</button><div className="profile-avatar" role="img" aria-label="Профиль сотрудника"><div><img src="./assets/flow/16/fdd9b.svg" width="40.911" height="53.716" alt=""/></div></div></div>
}
export function NotificationPopover(){
 const notice=useContext(NotificationContext),panel=useRef<HTMLElement>(null);
 useEffect(()=>{
  if(!notice.open)return;
  const previous=document.activeElement as HTMLElement;
  panel.current?.focus({preventScroll:true});
  const outside=(e:PointerEvent)=>{if(!(e.target as HTMLElement).closest('[data-notification-panel],[data-notification-trigger]'))notice.onClose()};
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();notice.onClose()}};
  document.addEventListener('pointerdown',outside);window.addEventListener('keydown',key);
  return()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('keydown',key);if(previous?.isConnected)previous.focus({preventScroll:true})};
 },[notice.open]);
 if(!notice.open)return null;
 return <section ref={panel} tabIndex={-1} role="dialog" aria-label="Уведомления" id="travel-notifications" data-notification-panel className={`notification-popover ${notice.hasIssue?'':'notification-empty'}`}><div className="notification-glow" aria-hidden="true"><img src="./assets/flow/17/86479.svg" width="1154.137" height="360.111" alt=""/></div>{notice.hasIssue?<><h2>Перелет больше недоступен</h2><p>Во время оформления билеты на выбранный рейс закончились. Подберите другой перелет — остальные данные поездки сохранены</p><button className="notification-replace" type="button" onClick={notice.onReplace}>Выбрать другой перелет</button><button className="notification-read" type="button" onClick={notice.onRead}>Отметить как прочитанное</button></>:<><h2>Уведомления</h2><p className="notification-empty-text">Новых уведомлений нет</p></>}</section>
}
export function UnavailableTransport({onChoose}){
 return <section className="unavailable-transport" data-node-id="382:25951"><div className="unavailable-transport-heading"><h2>Транспорт</h2><span>Требует изменения</span></div><div className="unavailable-transport-divider"/><p>Во время оформления билеты на выбранный рейс закончились. Подберите другой перелет</p><button type="button" onClick={onChoose}>Выбрать другой перелет</button></section>
}
