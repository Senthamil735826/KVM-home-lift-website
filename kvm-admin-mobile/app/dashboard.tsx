import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const API_BASE_URL = "https://strainer-washboard-earplugs.ngrok-free.dev";

type Enquiry = {
  id: number | string;
  name: string;
  phone: string;
  email?: string;
  requirement: string;
  address?: string;
  message?: string;
  date?: string;
  createdAt?: string;
  created_at?: string;
  status: "New" | "Contacted" | "Site Visit" | "Completed";
};

type Stat = {
  title: string;
  value: number;
  icon: string;
};

export default function Dashboard() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [productCount, setProductCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // ============================================================
  // LOAD DASHBOARD DATA
  // Same API logic as Web Admin
  // ============================================================

  const loadDashboardData = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        // -------------------------
        // ENQUIRIES
        // -------------------------

        const enquiriesResponse = await fetch(
          `${API_BASE_URL}/api/enquiries`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!enquiriesResponse.ok) {
          throw new Error(
            "Failed to load enquiries"
          );
        }

        const enquiriesData =
          await enquiriesResponse.json();

        if (Array.isArray(enquiriesData)) {
          setEnquiries(enquiriesData);
        } else if (
          Array.isArray(
            enquiriesData?.enquiries
          )
        ) {
          setEnquiries(
            enquiriesData.enquiries
          );
        } else {
          setEnquiries([]);
        }

        // -------------------------
        // PRODUCTS
        // -------------------------

        const productsResponse = await fetch(
          `${API_BASE_URL}/api/products`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (productsResponse.ok) {
          const productsData =
            await productsResponse.json();

          if (Array.isArray(productsData)) {
            setProductCount(
              productsData.length
            );
          } else if (
            Array.isArray(
              productsData?.products
            )
          ) {
            setProductCount(
              productsData.products.length
            );
          } else if (
            Array.isArray(
              productsData?.data
            )
          ) {
            setProductCount(
              productsData.data.length
            );
          } else {
            setProductCount(0);
          }
        } else {
          setProductCount(0);
        }
      } catch (err) {
        console.error(
          "Dashboard error:",
          err
        );

        setError(
          "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  // ============================================================
  // INITIAL LOAD
  // ============================================================

  useEffect(() => {
    loadDashboardData();

    // Same 10-second refresh behavior
    // as the Web Admin
    const interval = setInterval(() => {
      loadDashboardData();
    }, 10000);

    return () => {
      clearInterval(interval);
    };
  }, [loadDashboardData]);

  // ============================================================
  // COUNTS
  // ============================================================

  const newLeads = enquiries.filter(
    (item) => item.status === "New"
  ).length;

  const siteVisits = enquiries.filter(
    (item) => item.status === "Site Visit"
  ).length;

  // ============================================================
  // STATS
  // Same 4 stats as Web Admin
  // ============================================================

  const stats: Stat[] = [
    {
      title: "Total Enquiries",
      value: enquiries.length,
      icon: "💬",
    },
    {
      title: "New Leads",
      value: newLeads,
      icon: "👥",
    },
    {
      title: "Site Visits",
      value: siteVisits,
      icon: "📅",
    },
    {
      title: "Products",
      value: productCount,
      icon: "📦",
    },
  ];

  // ============================================================
  // DATE FORMATTER
  // ============================================================

  const formatDate = (dateValue?: string) => {
    if (!dateValue) {
        return "—";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "—";
    }

    return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(date);
    };

  // ============================================================
  // RECENT ENQUIRIES
  // Same as Web Admin: latest 10
  // ============================================================

  const recentEnquiries = [...enquiries]
    .sort((a, b) => {
      const dateA = new Date(
        a.createdAt ??
          a.date ??
          a.created_at ??
          ""
      ).getTime();

      const dateB = new Date(
        b.createdAt ??
          b.date ??
          b.created_at ??
          ""
      ).getTime();

      if (
        Number.isNaN(dateA) &&
        Number.isNaN(dateB)
      ) {
        return 0;
      }

      if (Number.isNaN(dateA)) {
        return 1;
      }

      if (Number.isNaN(dateB)) {
        return -1;
      }

      return dateB - dateA;
    })
    .slice(0, 10);

  // ============================================================
  // STATUS
  // ============================================================

  const getStatusStyle = (
    status: Enquiry["status"]
  ) => {
    switch (status) {
      case "New":
        return styles.statusNew;

      case "Contacted":
        return styles.statusContacted;

      case "Site Visit":
        return styles.statusVisit;

      case "Completed":
        return styles.statusCompleted;

      default:
        return styles.statusDefault;
    }
  };

  // ============================================================
  // NAVIGATION
  // ============================================================

  const openEnquiries = () => {
    router.push("/enquiries" as any);
  };

  const openProducts = () => {
    router.push("/products" as any);
  };

  const openProjects = () => {
    router.push("/projects" as any);
  };

  const openSettings = () => {
    router.push("/settings" as any);
  };

  // ============================================================
  // REFRESH
  // ============================================================

  const handleRefresh = () => {
    loadDashboardData(true);
  };

  // ============================================================
  // UI
  // ============================================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>

        {/* ====================================================
            MOBILE HEADER
        ==================================================== */}

        <View style={styles.header}>
          <View>
            <Text style={styles.headerSmall}>
              Admin Panel
            </Text>

            <Text style={styles.headerTitle}>
              Dashboard
            </Text>
          </View>

          <Pressable
            onPress={handleRefresh}
            disabled={refreshing || loading}
            style={({ pressed }) => [
              styles.refreshButton,
              pressed &&
                styles.refreshButtonPressed,
            ]}
          >
            {refreshing ? (
              <ActivityIndicator
                size="small"
                color="#475569"
              />
            ) : (
              <Text style={styles.refreshIcon}>
                ↻
              </Text>
            )}
          </Pressable>
        </View>

        {/* ====================================================
            MOBILE NAVIGATION
            Same Web Admin sections
        ==================================================== */}

        <View style={styles.navigation}>
          <Pressable
            onPress={() => {}}
            style={[
              styles.navItem,
              styles.navItemActive,
            ]}
          >
            <Text style={styles.navIcon}>
              ▦
            </Text>

            <Text
              style={styles.navTextActive}
            >
              Dashboard
            </Text>
          </Pressable>

          <Pressable
            onPress={openEnquiries}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              💬
            </Text>

            <Text style={styles.navText}>
              Enquiries
            </Text>
          </Pressable>

          <Pressable
            onPress={openProducts}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              📦
            </Text>

            <Text style={styles.navText}>
              Products
            </Text>
          </Pressable>

          <Pressable
            onPress={openProjects}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              📁
            </Text>

            <Text style={styles.navText}>
              Projects
            </Text>
          </Pressable>

          <Pressable
            onPress={openSettings}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              ⚙
            </Text>

            <Text style={styles.navText}>
              Settings
            </Text>
          </Pressable>
        </View>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={
            styles.content
          }
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#f59e0b"
            />
          }
        >

          {/* ==================================================
              WELCOME BOX
              Same Web Admin design
          ================================================== */}

          <View style={styles.welcomeBox}>
            <Text style={styles.welcomeBrand}>
              KVM HOME LIFT
            </Text>

            <Text style={styles.welcomeTitle}>
              Welcome, Admin 👋
            </Text>

            <Text style={styles.welcomeDescription}>
              Here's what's happening with
              your business today.
            </Text>
          </View>

          {/* ==================================================
              STATS
              Same 2 × 2 mobile layout
          ================================================== */}

          <View style={styles.statsGrid}>
            {stats.map((stat) => (
              <View
                key={stat.title}
                style={styles.statCard}
              >
                <View
                  style={
                    styles.statTop
                  }
                >
                  <View
                    style={
                      styles.statIconBox
                    }
                  >
                    <Text
                      style={
                        styles.statIcon
                      }
                    >
                      {stat.icon}
                    </Text>
                  </View>

                  <Text
                    style={
                      styles.statArrow
                    }
                  >
                    ↗
                  </Text>
                </View>

                <Text
                  style={
                    styles.statTitle
                  }
                >
                  {stat.title}
                </Text>

                <Text
                  style={
                    styles.statValue
                  }
                >
                  {stat.value}
                </Text>
              </View>
            ))}
          </View>

          {/* ==================================================
              ERROR
          ================================================== */}

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          ) : null}

          {/* ==================================================
              RECENT ENQUIRIES
          ================================================== */}

          <View style={styles.enquiriesCard}>

            <View
              style={
                styles.enquiriesHeader
              }
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={
                    styles.enquiriesTitle
                  }
                >
                  Recent Enquiries
                </Text>

                <Text
                  style={
                    styles.enquiriesSubtitle
                  }
                >
                  Enquiries received from
                  your website.
                </Text>
              </View>

              <View
                style={
                  styles.autoRefreshBadge
                }
              >
                <Text
                  style={
                    styles.autoRefreshText
                  }
                >
                  10s
                </Text>
              </View>
            </View>

            {/* LOADING */}

            {loading ? (
              <View
                style={
                  styles.loadingContainer
                }
              >
                <ActivityIndicator
                  size="large"
                  color="#f59e0b"
                />

                <Text
                  style={
                    styles.loadingText
                  }
                >
                  Loading enquiries...
                </Text>
              </View>
            ) : enquiries.length === 0 ? (
              /* NO ENQUIRIES */

              <View
                style={
                  styles.emptyContainer
                }
              >
                <Text
                  style={
                    styles.emptyIcon
                  }
                >
                  💬
                </Text>

                <Text
                  style={
                    styles.emptyTitle
                  }
                >
                  No enquiries yet
                </Text>

                <Text
                  style={
                    styles.emptyDescription
                  }
                >
                  Customer enquiries will
                  appear here.
                </Text>
              </View>
            ) : (
              /* MOBILE ENQUIRY CARDS */

              <View
                style={
                  styles.enquiryList
                }
              >
                {recentEnquiries.map(
                  (enquiry) => (
                    <View
                      key={String(
                        enquiry.id
                      )}
                      style={
                        styles.enquiryItem
                      }
                    >

                      {/* CUSTOMER */}

                      <View
                        style={
                          styles.enquiryTop
                        }
                      >
                        <View
                          style={{
                            flex: 1,
                          }}
                        >
                          <Text
                            style={
                              styles.customerName
                            }
                            numberOfLines={1}
                          >
                            {enquiry.name ||
                              "Unknown"}
                          </Text>

                          {enquiry.email ? (
                            <Text
                              style={
                                styles.customerEmail
                              }
                              numberOfLines={1}
                            >
                              {enquiry.email}
                            </Text>
                          ) : null}
                        </View>

                        <View
                          style={[
                            styles.statusBadge,
                            getStatusStyle(
                              enquiry.status
                            ),
                          ]}
                        >
                          <Text
                            style={
                              styles.statusText
                            }
                          >
                            {enquiry.status}
                          </Text>
                        </View>
                      </View>

                      {/* DETAILS */}

                      <View
                        style={
                          styles.detailRow
                        }
                      >
                        <Text
                          style={
                            styles.detailLabel
                          }
                        >
                          Phone
                        </Text>

                        <Text
                          style={
                            styles.detailValue
                          }
                        >
                          {enquiry.phone ||
                            "—"}
                        </Text>
                      </View>

                      <View
                        style={
                          styles.detailRow
                        }
                      >
                        <Text
                          style={
                            styles.detailLabel
                          }
                        >
                          Requirement
                        </Text>

                        <Text
                          style={
                            styles.detailValue
                          }
                          numberOfLines={2}
                        >
                          {enquiry.requirement ||
                            "—"}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.detailRow,
                          {
                            borderBottomWidth: 0,
                          },
                        ]}
                      >
                        <Text
                          style={
                            styles.detailLabel
                          }
                        >
                          Date
                        </Text>

                        <Text
                          style={
                            styles.detailValue
                          }
                        >
                          {formatDate(
                            enquiry.createdAt ??
                              enquiry.date ??
                              enquiry.created_at
                          )}
                        </Text>
                      </View>

                    </View>
                  )
                )}
              </View>
            )}
          </View>

          {/* FOOTER */}

          <Text style={styles.footer}>
            KVM Home Lift Admin
          </Text>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// ============================================================
// STYLES
// Based on Web Admin:
// slate-100 background
// white cards
// slate-950 welcome
// amber-500 branding
// ============================================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  screen: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  // ----------------------------------------------------------
  // HEADER
  // ----------------------------------------------------------

  header: {
    minHeight: 78,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerSmall: {
    fontSize: 13,
    color: "#64748b",
  },

  headerTitle: {
    marginTop: 3,
    fontSize: 27,
    fontWeight: "800",
    color: "#020617",
  },

  refreshButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },

  refreshButtonPressed: {
    backgroundColor: "#f8fafc",
  },

  refreshIcon: {
    fontSize: 27,
    color: "#475569",
    lineHeight: 30,
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------

  navigation: {
    backgroundColor: "#020617",
    minHeight: 66,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },

  navItem: {
    minWidth: 62,
    height: 54,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },

  navItemActive: {
    backgroundColor: "#1e293b",
  },

  navIcon: {
    fontSize: 17,
    color: "#cbd5e1",
  },

  navText: {
    marginTop: 3,
    fontSize: 9,
    fontWeight: "600",
    color: "#94a3b8",
  },

  navTextActive: {
    marginTop: 3,
    fontSize: 9,
    fontWeight: "800",
    color: "#f59e0b",
  },

  // ----------------------------------------------------------
  // SCROLL
  // ----------------------------------------------------------

  scroll: {
    flex: 1,
  },

  content: {
    padding: 16,
    paddingBottom: 35,
  },

  // ----------------------------------------------------------
  // WELCOME
  // ----------------------------------------------------------

  welcomeBox: {
    backgroundColor: "#020617",
    borderRadius: 24,
    padding: 22,
    minHeight: 170,
    justifyContent: "center",
  },

  welcomeBrand: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#f59e0b",
  },

  welcomeTitle: {
    marginTop: 8,
    fontSize: 25,
    fontWeight: "800",
    color: "#ffffff",
  },

  welcomeDescription: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
    color: "rgba(255,255,255,0.6)",
  },

  // ----------------------------------------------------------
  // STATS
  // ----------------------------------------------------------

  statsGrid: {
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },

  statCard: {
    width: "48.5%",
    minHeight: 145,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
    padding: 15,
  },

  statTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  statIconBox: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#fef3c7",
    alignItems: "center",
    justifyContent: "center",
  },

  statIcon: {
    fontSize: 20,
  },

  statArrow: {
    fontSize: 19,
    color: "#cbd5e1",
  },

  statTitle: {
    marginTop: 15,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "500",
    color: "#64748b",
  },

  statValue: {
    marginTop: 2,
    fontSize: 27,
    fontWeight: "800",
    color: "#020617",
  },

  // ----------------------------------------------------------
  // ERROR
  // ----------------------------------------------------------

  errorBox: {
    marginTop: 14,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#fecaca",
    backgroundColor: "#fef2f2",
  },

  errorText: {
    fontSize: 13,
    color: "#dc2626",
  },

  // ----------------------------------------------------------
  // ENQUIRIES
  // ----------------------------------------------------------

  enquiriesCard: {
    marginTop: 14,
    overflow: "hidden",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
  },

  enquiriesHeader: {
    paddingHorizontal: 17,
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    flexDirection: "row",
    alignItems: "center",
  },

  enquiriesTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#020617",
  },

  enquiriesSubtitle: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: "#64748b",
  },

  autoRefreshBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: "#f1f5f9",
  },

  autoRefreshText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#64748b",
  },

  loadingContainer: {
    minHeight: 230,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },

  loadingText: {
    marginTop: 13,
    fontSize: 13,
    color: "#64748b",
  },

  emptyContainer: {
    minHeight: 230,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },

  emptyIcon: {
    fontSize: 35,
    opacity: 0.4,
  },

  emptyTitle: {
    marginTop: 13,
    fontSize: 16,
    fontWeight: "700",
    color: "#020617",
  },

  emptyDescription: {
    marginTop: 4,
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
  },

  enquiryList: {
    padding: 10,
  },

  enquiryItem: {
    padding: 14,
    marginBottom: 9,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
  },

  enquiryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 8,
  },

  customerName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#020617",
  },

  customerEmail: {
    marginTop: 3,
    fontSize: 10,
    color: "#94a3b8",
  },

  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },

  statusNew: {
    backgroundColor: "#dbeafe",
  },

  statusContacted: {
    backgroundColor: "#fef3c7",
  },

  statusVisit: {
    backgroundColor: "#dcfce7",
  },

  statusCompleted: {
    backgroundColor: "#dcfce7",
  },

  statusDefault: {
    backgroundColor: "#f1f5f9",
  },

  detailRow: {
    minHeight: 34,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    flexDirection: "row",
    alignItems: "center",
  },

  detailLabel: {
    width: 95,
    fontSize: 11,
    fontWeight: "600",
    color: "#94a3b8",
  },

  detailValue: {
    flex: 1,
    fontSize: 12,
    color: "#475569",
  },

  footer: {
    marginTop: 25,
    textAlign: "center",
    fontSize: 11,
    color: "#94a3b8",
  },
});