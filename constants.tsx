
import { Camera, SecurityEvent, ActivityHistory } from './types';

export const CAMERAS: Camera[] = [
  {
    id: '1',
    name: 'CAM-01 Entrance',
    location: 'Main Lobby North',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ7XSCtIDriYzxxXS8P2BXe9faZI-DnZYJw1evEYUYipxKTmyFUPXkKLirive_dge5OQ5vcOwhfsZTIudMefaCcqmwyugR_SGOD0_vxMfe2JlHlBwFnF7UuqPcO_4u_DlbkVYCxLymSAZYAuN8eyWQ18Lx2QYG2DFI37vEhqbmACjLcVuR9LmE0aY_yE8T39WdXia_FW30UW6SSBw8crd6EJv1MzTxwjTb2XuukvC90tM7VBA0B0Tzhvaog7AghM2rkDYeTI-5rZo',
    status: 'motion',
    resolution: '3840x2160',
    bitrate: '8.4 Mbps',
    fps: 30,
    health: 98,
    detections: ['Person', 'Access Badge']
  },
  {
    id: '2',
    name: 'CAM-02 Perimeter',
    location: 'West Fence Gate',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf_wJTKODaubriuEKXB9tnZNu2YrfBY_Ja7Y-Ovyclxo6yB4APtiAOj-2lvkLvQ4jiTX2NXjqbCpZnjbEteuURQJtJaGwrGCq4TwhiGSEUNzvzDx9RNi3M_t8Zc26bbPXS4KrGyzkX3MEZsi9HaVkqre_iCE32CKw2rZt-lT2gOj2lLoD9p1P_QVDdQ1TKqfNMJhYc6pudS-Wfl63SfxQJSKoE0PXiQ8ULeL2DIQGGTf6-dvrS-aiiK5CQgddFjlmo3nvy0uAsJz8',
    status: 'live',
    resolution: '1920x1080',
    bitrate: '4.2 Mbps',
    fps: 24,
    health: 100
  },
  {
    id: '3',
    name: 'CAM-03 Storage',
    location: 'Warehouse Floor A',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe5-YzlhkeKUMTl-ugpr0blpPdCwHfooH6nN2QPhSTAvcOMMiUc0fE6bzvxfrUq-2dmR6khwgSf7BcCP2H8cbTPJtwlQvPWTwUwPQXvHF8xhC1HmAnlhWhuH-aBjj08tQwOEsfafrWWH88H1GoaMm5ZUuHnXzHBPBav848YnWmO962_K9xF1be47Nm199S-pOQoxpQdkB8yWlU-kMzm-QIM25714kuxpw62YTFST0igPqL3LVxYP5PxDiCPZXJ3qf5kRZm0NP-22Y',
    status: 'live',
    resolution: '1920x1080',
    bitrate: '3.1 Mbps',
    fps: 15,
    health: 85
  },
  {
    id: '4',
    name: 'CAM-04 Office',
    location: 'Level 2 Workspace',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWS4RgWMEz9qB2465kkM9YHlCL_tQohRqvlqJkTVoIzAoANsT5tYhOm7MDKms2f_SCot0Xt80B6UT34zvNmKv8_rXIhiH0bm15wD2FdIiiknN_cMIuDW_9ICG_F_HJSDRKfhUzFE4F5NBSgZnTtsn1s4mf-dLdrDJ4YVjk0HRbWKTyZIzToJV2o69unGYrUkZOPYhbyLzDxAMg78tYvT3BDfGP18Udd_iGWdotzefvIKBcTdiCRzR7LEIRy0zVtX6wvE0uGMrJPvA',
    status: 'live',
    resolution: '1920x1080',
    bitrate: '2.8 Mbps',
    fps: 30,
    health: 99
  }
];

export const EVENTS: SecurityEvent[] = [
  {
    id: 'e1',
    type: 'person',
    location: 'Main Lobby',
    time: '14:22:45',
    date: 'today',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxqhAT5hVabiIk-5oL7dQEBVlWreEDd8bBkX6EH9sVSRwgNKs1uSpvK0uV7GOSQp8cb-4woIEB8bakZaFBHxDzh_bX8X-2eU5DIhtqWY1PSAZL_oNTZA9dcDjbHDThW6ypFk1_73Gs_QCospCUgS6smWYlQZAqp7B8zw2LyOS81y5FDPkDwJF6EwTArUbvuNf9ZgUQ63IIWL7xFQ8vMoKx3SaXy1O9OKhpBUn0DD9PZbpbd-lMKo-Z44A_nBGPPYKB-SRWIagAMfE',
    hasSeen: false,
    priority: 'medium'
  },
  {
    id: 'e2',
    type: 'vehicle',
    location: 'West Gate',
    time: '13:05:12',
    date: 'today',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyFbS9STpWtsXDhgYeL7FiSbMUr7CZe1yShcnipy9VtLXBerv6LgLPjK3hDLPem12OnJu_aUW2j5YWU6USrTRfAtX2cABVT8JeRDcDG3azDfuGbwxJEZBo0RaSS89Nh7Rj25OI89VT7tZ994VEE9yUD17RzNZhEm2AZ7Lwpd2z5I1gDBrqcvDU2fk1pZoqqzXIc5FoK3AWdDZ6b2tM62UjW1GzKpG4DLtMnjQnAXe76V-xw4grcOpmQgbnihffkFKQ6qb1MD2NhrM',
    hasSeen: true,
    priority: 'low'
  },
  {
    id: 'e3',
    type: 'motion',
    location: 'Vault Entrance',
    time: '23:15:33',
    date: 'yesterday',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGOTpUjlz8ZRdO9DPG1v1fqktj55ZsbzUZMsdfF6OzeIev3pwXpzMTslYP7NjqS97j_s9IQl5Uc2PKuuuPjpZV-J4-iE8DUogxkYRvE9pYyp8S8KyjYemSJOG962QmuH7lbg8a35tPsBi9BeFF7ETv0W4oLOA5j7DaeYo-NZ5hMJWJMqOssbknzvViRjOBrSA4Mgog5Wz7IXJby0Non2nHw5mcJ4eEcLtI17Shywb5CH1Xe-QJFfH04WH5L9QDZmMOzPNwan2L99A',
    hasSeen: true,
    priority: 'high'
  }
];

export const MOCK_HISTORY: ActivityHistory[] = [
  { time: '14:22:15', event: 'Unrecognized personnel in Lobby', isImportant: true },
  { time: '14:15:00', event: 'Automatic patrol pattern completed' },
  { time: '13:58:22', event: 'Storage temperature nominal: 18°C' },
  { time: '13:45:10', event: 'New log entry: Server room access by UID_492' }
];
