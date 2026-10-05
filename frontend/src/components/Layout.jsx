import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  LayoutDashboard, 
  MapPin, 
  Sparkles, 
  ScanSearch, 
  CloudSun, 
  TrendingUp, 
  FlaskConical, 
  BarChart3, 
  FileText, 
  MessageSquare, 
  ShieldCheck, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  User,
  Users,
  ChevronDown,
  BookOpen,
  LineChart,
  Bot,
  Sliders,
  History,
  KeyRound,
  FileSpreadsheet,
  Activity
} from 'lucide-react';
import { useAuth } from '../utils/AuthContext';
import { notificationService } from '../services/api';

export default function Layout({ activeTab, setActiveTab, children }) {
  const { user, logout } = useAuth();
  
  // GLOBAL DRAWER NAVIGATION STATE:
  // Hidden by default across EVERY page on load. Appears ONLY when clicking the hamburger button.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // State for expanded parent groups in the sidebar
  const [expandedGroups, setExpandedGroups] = useState({
    agri_management: true,
    farmers_experts: true,
    market_intelligence: true,
    agri_knowledge: true,
    ai_analytics: true,
    platform_admin: true,
    reports: true,
    farmer_support: true,
    my_farms: true,
    crop_agriculture: true,
    expert_support: true
  });

  // Keyboard accessibility: ESC key closes sidebar drawer & popovers
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isSidebarOpen) setIsSidebarOpen(false);
        if (showNotifications) setShowNotifications(false);
        if (showProfileMenu) setShowProfileMenu(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen, showNotifications, showProfileMenu]);

  useEffect(() => {
    if (user?.userId) {
      loadNotifications();
    }
  }, [user]);

  // Automatically expand group containing active tab
  useEffect(() => {
    const parentKey = findParentGroupKey(activeTab, user?.role);
    if (parentKey) {
      setExpandedGroups(prev => ({ ...prev, [parentKey]: true }));
    }
  }, [activeTab, user?.role]);

  const loadNotifications = async () => {
    try {
      const res = await notificationService.getNotifications(user.userId);
      setNotifications(res.data || []);
      setUnreadCount((res.data || []).filter(n => !n.isRead).length);
    } catch (err) {
      console.error("Notifications fetch error:", err);
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleGroup = (groupKey) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupKey]: !prev[groupKey]
    }));
  };

  // DYNAMIC ROLE-BASED NAVIGATION SCHEMAS
  const navigationByRole = {
    // 1. ADMIN NAVIGATION STRUCTURE
    ROLE_ADMIN: [
      {
        groupKey: 'dashboard',
        isGroup: false,
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard
      },
      {
        groupKey: 'agri_management',
        isGroup: true,
        title: 'Agriculture Management',
        icon: Sprout,
        children: [
          { id: 'farms', label: 'Crop Management', icon: Sprout },
          { id: 'disease-detection', label: 'Disease Knowledge Base', icon: ScanSearch },
          { id: 'fertilizer-guidance', label: 'Fertilizer Guidance', icon: FlaskConical },
          { id: 'crop-recommendation', label: 'Crop Recommendations', icon: Sparkles }
        ]
      },
      {
        groupKey: 'farmers_experts',
        isGroup: true,
        title: 'Farmers & Experts',
        icon: Users,
        children: [
          { id: 'admin-farmers', label: 'Farmer Directory', icon: User },
          { id: 'admin-experts', label: 'Expert Directory', icon: ShieldCheck },
          { id: 'expert-consultation', label: 'Expert Consultations', icon: MessageSquare },
          { id: 'expert-queries', label: 'Farmer Field Cases', icon: ScanSearch }
        ]
      },
      {
        groupKey: 'market_intelligence',
        isGroup: true,
        title: 'Market Intelligence',
        icon: TrendingUp,
        children: [
          { id: 'admin-market', label: 'Mandi Price Master', icon: FileSpreadsheet },
          { id: 'market-prices', label: 'Market Prices', icon: TrendingUp },
          { id: 'market-trends', label: 'Market Trends', icon: LineChart }
        ]
      },
      {
        groupKey: 'agri_knowledge',
        isGroup: true,
        title: 'Agriculture Knowledge',
        icon: BookOpen,
        children: [
          { id: 'government-schemes', label: 'Govt Schemes', icon: FileText },
          { id: 'articles', label: 'Agri Advisory Articles', icon: BookOpen }
        ]
      },
      {
        groupKey: 'ai_analytics',
        isGroup: true,
        title: 'AI & Analytics',
        icon: Bot,
        children: [
          { id: 'disease-detection', label: 'Disease Analysis', icon: ScanSearch },
          { id: 'crop-recommendation', label: 'Crop Recommendation Analytics', icon: Sparkles },
          { id: 'yield-prediction', label: 'Yield Prediction', icon: BarChart3 },
          { id: 'ai-history', label: 'AI Analysis History', icon: History }
        ]
      },
      {
        groupKey: 'platform_admin',
        isGroup: true,
        title: 'Platform Administration',
        icon: ShieldCheck,
        children: [
          { id: 'admin-users', label: 'User Directory', icon: User },
          { id: 'admin-roles', label: 'Role & Permissions', icon: KeyRound },
          { id: 'admin-settings', label: 'Platform Settings', icon: Sliders },
          { id: 'admin-audit', label: 'Audit Log Trail', icon: History },
          { id: 'admin-config', label: 'System Configuration', icon: Sliders }
        ]
      },
      {
        groupKey: 'reports',
        isGroup: true,
        title: 'Reports',
        icon: FileSpreadsheet,
        children: [
          { id: 'admin-reports-farmer', label: 'Farmer Reports', icon: FileText },
          { id: 'admin-reports-crop', label: 'Crop Reports', icon: Sprout },
          { id: 'admin-reports-disease', label: 'Disease Reports', icon: ScanSearch },
          { id: 'admin-reports-market', label: 'Market Reports', icon: TrendingUp },
          { id: 'admin-reports-expert', label: 'Expert Reports', icon: ShieldCheck },
          { id: 'admin-reports-ai', label: 'AI Reports', icon: Bot }
        ]
      }
    ],

    // 2. FARMER NAVIGATION STRUCTURE
    ROLE_FARMER: [
      {
        groupKey: 'dashboard',
        isGroup: false,
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard
      },
      {
        groupKey: 'my_farms',
        isGroup: true,
        title: 'My Farms',
        icon: MapPin,
        children: [
          { id: 'farms', label: 'Registered Farms', icon: MapPin },
          { id: 'farms-history', label: 'Crop History', icon: History }
        ]
      },
      {
        groupKey: 'crop_agriculture',
        isGroup: true,
        title: 'Crop & Agriculture',
        icon: Sprout,
        children: [
          { id: 'crop-recommendation', label: 'Crop Recommendations', icon: Sparkles },
          { id: 'disease-detection', label: 'Disease Analysis', icon: ScanSearch },
          { id: 'fertilizer-guidance', label: 'Fertilizer Guidance', icon: FlaskConical },
          { id: 'weather', label: 'Farming Guidance & Weather', icon: CloudSun }
        ]
      },
      {
        groupKey: 'market_intelligence',
        isGroup: true,
        title: 'Market Intelligence',
        icon: TrendingUp,
        children: [
          { id: 'market-prices', label: 'Market Prices', icon: TrendingUp },
          { id: 'mandi-prices', label: 'Mandi Prices', icon: FileSpreadsheet },
          { id: 'market-trends', label: 'Market Trends', icon: LineChart }
        ]
      },
      {
        groupKey: 'agri_knowledge',
        isGroup: true,
        title: 'Agriculture Knowledge',
        icon: BookOpen,
        children: [
          { id: 'government-schemes', label: 'Govt Schemes', icon: FileText },
          { id: 'articles', label: 'Agri Advisory Articles', icon: BookOpen }
        ]
      },
      {
        groupKey: 'ai_analytics',
        isGroup: true,
        title: 'AI & Analytics',
        icon: Bot,
        children: [
          { id: 'crop-recommendation', label: 'Crop Recommendation', icon: Sparkles },
          { id: 'yield-prediction', label: 'Yield Prediction', icon: BarChart3 },
          { id: 'ai-history', label: 'My AI Analysis History', icon: History }
        ]
      },
      {
        groupKey: 'expert_support',
        isGroup: true,
        title: 'Expert Support',
        icon: MessageSquare,
        children: [
          { id: 'expert-consultation', label: 'Expert Consultation', icon: MessageSquare },
          { id: 'field-cases', label: 'My Field Cases', icon: ScanSearch },
          { id: 'consultation-history', label: 'Consultation History', icon: History }
        ]
      },
      {
        groupKey: 'notifications',
        isGroup: false,
        id: 'notifications',
        label: 'Notifications',
        icon: Bell
      },
      {
        groupKey: 'profile',
        isGroup: false,
        id: 'profile',
        label: 'My Profile',
        icon: User
      }
    ],

    // 3. EXPERT NAVIGATION STRUCTURE
    ROLE_EXPERT: [
      {
        groupKey: 'dashboard',
        isGroup: false,
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard
      },
      {
        groupKey: 'farmer_support',
        isGroup: true,
        title: 'Farmer Support',
        icon: Users,
        children: [
          { id: 'admin-farmers', label: 'Farmer Directory', icon: User },
          { id: 'expert-queries', label: 'Farmer Field Cases', icon: ScanSearch },
          { id: 'expert-consultation', label: 'Expert Consultations', icon: MessageSquare },
          { id: 'consultation-history', label: 'Consultation History', icon: History }
        ]
      },
      {
        groupKey: 'agri_knowledge',
        isGroup: true,
        title: 'Agriculture Knowledge',
        icon: BookOpen,
        children: [
          { id: 'crop-knowledge', label: 'Crop Knowledge', icon: Sprout },
          { id: 'disease-detection', label: 'Disease Knowledge Base', icon: ScanSearch },
          { id: 'fertilizer-guidance', label: 'Fertilizer Guidance', icon: FlaskConical },
          { id: 'articles', label: 'Agri Advisory Articles', icon: BookOpen },
          { id: 'government-schemes', label: 'Govt Schemes', icon: FileText }
        ]
      },
      {
        groupKey: 'ai_analytics',
        isGroup: true,
        title: 'AI & Analytics',
        icon: Bot,
        children: [
          { id: 'disease-detection', label: 'Disease Analysis', icon: ScanSearch },
          { id: 'crop-recommendation', label: 'Crop Analysis', icon: Sparkles },
          { id: 'yield-prediction', label: 'Yield Prediction', icon: BarChart3 },
          { id: 'ai-history', label: 'AI Analysis History', icon: History }
        ]
      },
      {
        groupKey: 'market_intelligence',
        isGroup: true,
        title: 'Market Intelligence',
        icon: TrendingUp,
        children: [
          { id: 'market-prices', label: 'Market Prices', icon: TrendingUp },
          { id: 'mandi-prices', label: 'Mandi Prices', icon: FileSpreadsheet },
          { id: 'market-trends', label: 'Market Trends', icon: LineChart }
        ]
      },
      {
        groupKey: 'notifications',
        isGroup: false,
        id: 'notifications',
        label: 'Notifications',
        icon: Bell
      },
      {
        groupKey: 'profile',
        isGroup: false,
        id: 'profile',
        label: 'My Profile',
        icon: User
      }
    ]
  };

  const currentRole = user?.role || 'ROLE_FARMER';
  const roleSections = navigationByRole[currentRole] || navigationByRole.ROLE_FARMER;

  function findParentGroupKey(tabId, userRole) {
    const sections = navigationByRole[userRole] || navigationByRole.ROLE_FARMER;
    for (const sec of sections) {
      if (sec.isGroup && sec.children) {
        if (sec.children.some(c => c.id === tabId)) {
          return sec.groupKey;
        }
      }
    }
    return null;
  }

  const renderNavContent = () => (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
      {roleSections.map((sec) => {
        if (!sec.isGroup) {
          const Icon = sec.icon;
          const isActive = activeTab === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => {
                setActiveTab(sec.id);
                setIsSidebarOpen(false); // Closes drawer upon navigation
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '11px 14px',
                borderRadius: '8px',
                fontSize: '13.5px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#ffffff' : '#e2e8f0',
                background: isActive ? '#15803d' : 'transparent',
                border: 'none',
                borderLeft: isActive ? '3px solid #86efac' : '3px solid transparent',
                outline: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.18s ease'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = '#143827';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#e2e8f0';
                }
              }}
            >
              <Icon size={19} style={{ color: isActive ? '#86efac' : '#94a3b8', flexShrink: 0 }} />
              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {sec.label}
              </span>
            </button>
          );
        }

        // Parent Group Item
        const GroupIcon = sec.icon || Sprout;
        const isExpanded = !!expandedGroups[sec.groupKey];
        const isChildActive = sec.children?.some(c => c.id === activeTab);

        return (
          <div key={sec.groupKey} style={{ display: 'flex', flexDirection: 'column', marginTop: '2px' }}>
            <button
              type="button"
              onClick={() => toggleGroup(sec.groupKey)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '8px',
                fontSize: '13.5px',
                fontWeight: isChildActive ? 700 : 600,
                color: isChildActive ? '#ffffff' : '#e2e8f0',
                background: isChildActive ? '#113c24' : 'transparent',
                border: 'none',
                borderLeft: isChildActive ? '3px solid #16a34a' : '3px solid transparent',
                outline: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.18s ease'
              }}
              onMouseEnter={(e) => {
                if (!isChildActive) {
                  e.currentTarget.style.background = '#143827';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isChildActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#e2e8f0';
                }
              }}
            >
              <GroupIcon size={19} style={{ color: isChildActive ? '#4ade80' : '#86efac', flexShrink: 0 }} />
              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {sec.title}
              </span>
              <span style={{
                display: 'inline-flex',
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
                color: '#86efac'
              }}>
                <ChevronDown size={15} />
              </span>
            </button>

            {/* Child Links */}
            {isExpanded && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                marginTop: '2px',
                marginBottom: '4px',
                paddingLeft: '32px'
              }}>
                {sec.children.map((child, idx) => {
                  const ChildIcon = child.icon || FileText;
                  const isItemActive = activeTab === child.id;
                  return (
                    <button
                      key={`${child.id}-${idx}`}
                      onClick={() => {
                        setActiveTab(child.id);
                        setIsSidebarOpen(false); // Closes drawer upon navigation
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '7px 12px',
                        borderRadius: '6px',
                        fontSize: '12.5px',
                        fontWeight: isItemActive ? 700 : 500,
                        color: isItemActive ? '#ffffff' : '#94a3b8',
                        background: isItemActive ? '#15803d' : 'transparent',
                        border: 'none',
                        borderLeft: isItemActive ? '2px solid #86efac' : '2px solid transparent',
                        outline: 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => {
                        if (!isItemActive) {
                          e.currentTarget.style.background = '#133522';
                          e.currentTarget.style.color = '#f1f5f9';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isItemActive) {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = '#94a3b8';
                        }
                      }}
                    >
                      <ChildIcon size={14} style={{ color: isItemActive ? '#86efac' : '#64748b', flexShrink: 0 }} />
                      <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {child.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', width: '100%', position: 'relative' }}>
      
      {/* 
        GLOBAL DRAWER BACKDROP OVERLAY:
        Rendered across all viewports (Mobile, Tablet, Desktop) when sidebar is open.
      */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.45)',
            zIndex: 1050,
            backdropFilter: 'blur(3px)',
            transition: 'opacity 0.25s ease'
          }}
          aria-label="Close navigation overlay"
        />
      )}

      {/* 
        GLOBAL DRAWER SIDEBAR:
        Hidden off-canvas by default (translateX(-100%)) on ALL pages and screen sizes.
      */}
      <aside 
        id="global-sidebar-drawer"
        aria-hidden={!isSidebarOpen}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: '320px',
          maxWidth: '85vw',
          background: '#0f291e',
          color: '#e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1100,
          transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isSidebarOpen ? '6px 0 28px rgba(0,0,0,0.4)' : 'none',
          overflow: 'hidden'
        }}
      >
        {/* Brand Header with Close Icon */}
        <div style={{
          padding: '20px 22px',
          borderBottom: '1px solid #1e3a2d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
              padding: '9px',
              borderRadius: '12px',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)'
            }}>
              <Sprout size={22} />
            </div>
            <div>
              <h1 style={{ color: '#ffffff', fontSize: '17px', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                SMART AGRI
              </h1>
              <p style={{ color: '#86efac', fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {getRoleBadgeText(currentRole)}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close sidebar navigation"
            style={{ 
              background: 'rgba(255, 255, 255, 0.08)', 
              border: 'none', 
              color: '#94a3b8', 
              cursor: 'pointer',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.color = '#94a3b8';
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 14px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', padding: '0 12px 10px', letterSpacing: '0.06em' }}>
            Modules & Operations
          </div>
          {renderNavContent()}
        </div>

        {/* User Profile & Sign Out Footer */}
        <div style={{ padding: '16px 18px', borderTop: '1px solid #1e3a2d', background: '#0b2017' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#15803d',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '14px'
            }}>
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: '#f8fafc', fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.fullName || 'Logged User'}
              </div>
              <div style={{ color: '#4ade80', fontSize: '11px', fontWeight: 600 }}>
                {user?.role?.replace('ROLE_', '') || 'FARMER'}
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '9px 12px',
              borderRadius: '8px',
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              color: '#fca5a5',
              fontSize: '12.5px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.12)'}
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* 
        MAIN CONTENT VIEWPORT:
        Occupies 100% full width with ZERO reserved space.
      */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
        
        {/* Top Clean Header (NO TECHNICAL STATUS INFORMATION) */}
        <header style={{
          height: '70px',
          background: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}>
          {/* Left section: Hamburger Button + Logo/Active Page Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={() => setIsSidebarOpen(prev => !prev)}
              aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isSidebarOpen}
              aria-controls="global-sidebar-drawer"
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                cursor: 'pointer',
                color: '#15803d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '42px',
                height: '42px',
                padding: 0,
                transition: 'all 0.18s ease',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f0fdf4';
                e.currentTarget.style.borderColor = '#86efac';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f8fafc';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
              title={isSidebarOpen ? "Close Menu" : "Open Menu"}
            >
              {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Sprout size={18} />
              </div>
              <div>
                <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.01em' }}>
                  SMART AGRI
                </span>
                <span style={{ fontSize: '13.5px', color: '#64748b', marginLeft: '6px', fontWeight: 600 }}>
                  / {formatTabLabel(activeTab, user?.role)}
                </span>
              </div>
            </div>
          </div>

          {/* Right section: Clean User Actions (Notifications & Profile Dropdown) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {/* Notification Dropdown Trigger */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                style={{
                  position: 'relative',
                  background: '#f1f5f9',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#475569'
                }}
                aria-label="View notifications"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    background: '#ef4444',
                    color: 'white',
                    fontSize: '10px',
                    fontWeight: 700,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popover */}
              {showNotifications && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '50px',
                  width: '320px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
                  border: '1px solid #e2e8f0',
                  padding: '16px',
                  zIndex: 1200
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>Notifications ({unreadCount})</h3>
                    <button
                      onClick={() => setShowNotifications(false)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div style={{ maxHeight: '280px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {notifications.length === 0 ? (
                      <div style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center', padding: '16px' }}>No new notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          style={{
                            padding: '10px',
                            borderRadius: '8px',
                            background: n.isRead ? '#f8fafc' : '#f0fdf4',
                            border: '1px solid',
                            borderColor: n.isRead ? '#e2e8f0' : '#bbf7d0',
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ fontSize: '12px', fontWeight: 700, color: '#15803d' }}>{n.title}</div>
                          <div style={{ fontSize: '11px', color: '#475569', marginTop: '2px' }}>{n.message}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div style={{ position: 'relative' }}>
              <div 
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '6px 14px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '9999px',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#15803d',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700
                }}>
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>
                    {user?.fullName}
                  </span>
                  <span style={{ fontSize: '10.5px', fontWeight: 600, color: '#15803d' }}>
                    {user?.role?.replace('ROLE_', '')}
                  </span>
                </div>
                <ChevronDown size={14} color="#64748b" />
              </div>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '48px',
                  width: '220px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
                  border: '1px solid #e2e8f0',
                  padding: '8px',
                  zIndex: 1200,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px'
                }}>
                  <div style={{ padding: '8px 12px', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>{user?.fullName}</div>
                    <div style={{ fontSize: '11px', color: '#16a34a', fontWeight: 600 }}>{user?.role?.replace('ROLE_', '')}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{user?.email}</div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('profile');
                      setShowProfileMenu(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      border: 'none',
                      background: 'none',
                      borderRadius: '6px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      color: '#334155',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                  >
                    <User size={15} /> My Profile
                  </button>

                  {user?.role === 'ROLE_ADMIN' && (
                    <button
                      onClick={() => {
                        setActiveTab('admin-settings');
                        setShowProfileMenu(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        border: 'none',
                        background: 'none',
                        borderRadius: '6px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: '#334155',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                    >
                      <Sliders size={15} /> Platform Settings
                    </button>
                  )}

                  <div style={{ height: '1px', background: '#f1f5f9', margin: '4px 0' }} />

                  <button
                    onClick={logout}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      border: 'none',
                      background: 'none',
                      borderRadius: '6px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      color: '#dc2626',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#fef2f2'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content Viewport - Occupies 100% full width with zero reserved space */}
        <main style={{ flex: 1, padding: '28px 32px', width: '100%', boxSizing: 'border-box' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

function getRoleBadgeText(role) {
  if (role === 'ROLE_ADMIN') return 'Executive Administration';
  if (role === 'ROLE_EXPERT') return 'Certified Agronomist';
  return 'Farmer Portal';
}

function formatTabLabel(tabId, userRole) {
  if (!tabId) return 'Overview';
  if (tabId === 'dashboard') {
    if (userRole === 'ROLE_ADMIN') return 'Admin Executive Dashboard';
    if (userRole === 'ROLE_EXPERT') return 'Expert Dashboard';
    return 'Farmer Dashboard';
  }

  const labelMap = {
    'farms': 'Registered Farms',
    'farms-history': 'Crop History',
    'crop-recommendation': 'Crop Recommendation',
    'disease-detection': 'Disease Analysis Scanner',
    'weather': 'Agro Weather & Guidance',
    'market-prices': 'Market Prices',
    'mandi-prices': 'Mandi Price Rates',
    'market-trends': 'Market Trends',
    'admin-market': 'Mandi Price Master',
    'fertilizer-guidance': 'Fertilizer Guidance',
    'yield-prediction': 'Yield Prediction',
    'government-schemes': 'Government Schemes',
    'expert-consultation': 'Expert Consultation',
    'expert-queries': 'Farmer Field Cases',
    'field-cases': 'My Field Cases',
    'consultation-history': 'Consultation History',
    'admin-dashboard': 'Platform Administration',
    'admin-users': 'User Directory',
    'admin-farmers': 'Farmer Directory',
    'admin-experts': 'Expert Directory',
    'admin-roles': 'Role & Permissions',
    'admin-audit': 'Audit Log Trail',
    'admin-settings': 'Platform Settings',
    'admin-config': 'System Configuration',
    'admin-reports': 'Executive Reports',
    'admin-reports-farmer': 'Farmer Reports',
    'admin-reports-crop': 'Crop Reports',
    'admin-reports-disease': 'Disease Reports',
    'admin-reports-market': 'Market Reports',
    'admin-reports-expert': 'Expert Reports',
    'admin-reports-ai': 'AI Reports',
    'articles': 'Agri Advisory Articles',
    'crop-knowledge': 'Crop Knowledge Base',
    'ai-history': 'AI Analysis History',
    'notifications': 'Platform Notifications',
    'profile': 'My Profile'
  };

  return labelMap[tabId] || tabId.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
}
