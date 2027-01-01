self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list => {
    const open = list.find(c => c.url.includes('admin'));
    return open ? open.focus() : clients.openWindow('./admin.html');
  }));
});
