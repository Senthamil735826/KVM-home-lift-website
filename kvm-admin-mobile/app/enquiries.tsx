import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const API_BASE_URL = "https://strainer-washboard-earplugs.ngrok-free.dev";

type Enquiry = {
  id: number | string;
  name?: string;
  customerName?: string;
  phone?: string;
  email?: string;
  requirement?: string;
  address?: string;
  message?: string;
  status?: string;
  createdAt?: string;
  submittedAt?: string;
  created_at?: string;
  submitted_at?: string;
};

const NAV_ITEMS = [
  { key: "dashboard", icon: "▦", label: "Dashboard" },
  { key: "enquiries", icon: "▢", label: "Enquiries" },
  { key: "products", icon: "◇", label: "Products" },
  { key: "projects", icon: "▣", label: "Projects" },
  { key: "settings", icon: "⚙", label: "Settings" },
];

const STATUS_OPTIONS = ["All Status", "New", "Contacted", "Converted", "Closed"];

export default function EnquiriesScreen() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [expandedId, setExpandedId] = useState<number | string | null>(null);
  const [showStatusPicker, setShowStatusPicker] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | string | null>(null);

  const loadEnquiries = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      const list =
        Array.isArray(data)
          ? data
          : Array.isArray(data?.enquiries)
          ? data.enquiries
          : Array.isArray(data?.data)
          ? data.data
          : [];

      setEnquiries(list);
    } catch (error) {
      console.log("Enquiries error:", error);

      Alert.alert(
        "Connection Error",
        "Unable to load enquiries. Please check that your API server is running and reachable from the mobile device."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const onRefresh = () => {
    setRefreshing(true);
    loadEnquiries();
  };

  const getName = (item: Enquiry) =>
    item.name ||
    item.customerName ||
    "Unknown Customer";

  const getPhone = (item: Enquiry) =>
    item.phone || "No phone number";

  const getEmail = (item: Enquiry) =>
    item.email || "No email";

  const getRequirement = (item: Enquiry) =>
    item.requirement || "Not specified";

  const getAddress = (item: Enquiry) =>
    item.address || "No address provided";

  const getMessage = (item: Enquiry) =>
    item.message || "No message provided";

  const getStatus = (item: Enquiry) =>
    item.status || "New";

  const getDate = (item: Enquiry) =>
    item.createdAt ||
    item.submittedAt ||
    item.created_at ||
    item.submitted_at ||
    "";

  const formatDate = (value: string) => {
    if (!value) return "Unknown date";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");

    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;

    return `${day}/${month}/${year}, ${String(hours).padStart(
      2,
      "0"
    )}:${minutes} ${ampm}`;
  };

  const filteredEnquiries = useMemo(() => {
    const query = search.trim().toLowerCase();

    return enquiries.filter((item) => {
      const matchesSearch =
        !query ||
        getName(item).toLowerCase().includes(query) ||
        getPhone(item).toLowerCase().includes(query) ||
        getEmail(item).toLowerCase().includes(query) ||
        getRequirement(item).toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All Status" ||
        getStatus(item).toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter]);

  const updateStatus = async (
    item: Enquiry,
    newStatus: string
  ) => {
    setUpdatingId(item.id);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/enquiries/${item.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setEnquiries((previous) =>
        previous.map((enquiry) =>
          enquiry.id === item.id
            ? {
                ...enquiry,
                status: newStatus,
              }
            : enquiry
        )
      );

      setShowStatusPicker(false);
    } catch (error) {
      console.log("Status update error:", error);

      Alert.alert(
        "Update Failed",
        "Could not update enquiry status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteEnquiry = (item: Enquiry) => {
    Alert.alert(
      "Delete Enquiry",
      `Are you sure you want to delete the enquiry from ${getName(
        item
      )}?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const response = await fetch(
                `${API_BASE_URL}/api/enquiries/${item.id}`,
                {
                  method: "DELETE",
                  headers: {
                    Accept: "application/json",
                  },
                }
              );

              if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
              }

              setEnquiries((previous) =>
                previous.filter(
                  (enquiry) => enquiry.id !== item.id
                )
              );

              setExpandedId(null);
            } catch (error) {
              console.log("Delete error:", error);

              Alert.alert(
                "Delete Failed",
                "Could not delete this enquiry."
              );
            }
          },
        },
      ]
    );
  };

  const callCustomer = async (phone: string) => {
    if (!phone || phone === "No phone number") {
      Alert.alert("No Phone Number", "This enquiry has no phone number.");
      return;
    }

    const url = `tel:${phone.replace(/\s/g, "")}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        "Unable to Call",
        "Your device could not open the phone application."
      );
    }
  };

  const emailCustomer = async (email: string) => {
    if (!email || email === "No email") {
      Alert.alert("No Email", "This enquiry has no email address.");
      return;
    }

    const url = `mailto:${email}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        "Unable to Email",
        "No email application is available."
      );
    }
  };

  const shareEnquiry = async (item: Enquiry) => {
    const details = `
KVM HOME LIFT - ENQUIRY

Customer: ${getName(item)}
Phone: ${getPhone(item)}
Email: ${getEmail(item)}
Requirement: ${getRequirement(item)}
Submitted: ${formatDate(getDate(item))}

Address:
${getAddress(item)}

Message:
${getMessage(item)}

Status: ${getStatus(item)}
`.trim();

    try {
      await Share.share({
        message: details,
        title: `KVM Enquiry - ${getName(item)}`,
      });
    } catch (error) {
      console.log("Share error:", error);
    }
  };

  const printEnquiry = () => {
    Alert.alert(
      "Print",
      "Print functionality can be connected to your preferred printing package."
    );
  };

  const renderField = (
    icon: string,
    label: string,
    value: string,
    fullWidth = false
  ) => {
    return (
      <View
        style={[
          styles.detailCard,
          fullWidth && styles.detailCardFull,
        ]}
      >
        <View style={styles.detailLabelRow}>
          <Text style={styles.detailIcon}>{icon}</Text>
          <Text style={styles.detailLabel}>{label}</Text>
        </View>

        <Text style={styles.detailValue}>{value}</Text>
      </View>
    );
  };

  const renderExpandedContent = (item: Enquiry) => {
    const currentStatus = getStatus(item);

    return (
      <View style={styles.expandedArea}>
        <View style={styles.detailsGrid}>
          {renderField("♙", "CUSTOMER", getName(item))}
          {renderField("⌕", "PHONE", getPhone(item))}
          {renderField("✉", "EMAIL", getEmail(item))}
          {renderField("▣", "REQUIREMENT", getRequirement(item))}
          {renderField(
            "▦",
            "SUBMITTED",
            formatDate(getDate(item))
          )}

          <View style={styles.detailCard}>
            <View style={styles.detailLabelRow}>
              <Text style={styles.detailIcon}>●</Text>
              <Text style={styles.detailLabel}>STATUS</Text>
            </View>

            <Pressable
              style={styles.statusSelect}
              onPress={() =>
                setShowStatusPicker(!showStatusPicker)
              }
            >
              <Text style={styles.statusSelectText}>
                {currentStatus}
              </Text>

              <Text style={styles.chevronSmall}>
                {showStatusPicker ? "⌃" : "⌄"}
              </Text>
            </Pressable>

            {showStatusPicker && (
              <View style={styles.statusDropdown}>
                {STATUS_OPTIONS.filter(
                  (status) => status !== "All Status"
                ).map((status) => (
                  <Pressable
                    key={status}
                    style={styles.statusOption}
                    onPress={() => updateStatus(item, status)}
                  >
                    <Text
                      style={[
                        styles.statusOptionText,
                        currentStatus === status &&
                          styles.statusOptionActive,
                      ]}
                    >
                      {status}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}

            {updatingId === item.id && (
              <ActivityIndicator
                size="small"
                style={styles.statusLoader}
              />
            )}
          </View>
        </View>

        {renderField(
          "⌖",
          "ADDRESS",
          getAddress(item),
          true
        )}

        {renderField(
          "□",
          "MESSAGE",
          getMessage(item),
          true
        )}

        <View style={styles.actionGrid}>
          <Pressable
            style={[styles.actionButton, styles.callButton]}
            onPress={() => callCustomer(getPhone(item))}
          >
            <Text style={styles.callIcon}>⌕</Text>
            <Text style={styles.callButtonText}>Call</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => emailCustomer(getEmail(item))}
          >
            <Text style={styles.actionIcon}>✉</Text>
            <Text style={styles.actionText}>Email</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={printEnquiry}
          >
            <Text style={styles.actionIcon}>▤</Text>
            <Text style={styles.actionText}>Print</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => shareEnquiry(item)}
          >
            <Text style={styles.actionIcon}>⌯</Text>
            <Text style={styles.actionText}>Share</Text>
          </Pressable>

          <Pressable
            style={[
              styles.actionButton,
              styles.deleteButton,
            ]}
            onPress={() => deleteEnquiry(item)}
          >
            <Text style={styles.deleteIcon}>♜</Text>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable
            style={styles.menuButton}
            onPress={() => {
              Alert.alert(
                "Navigation",
                "Use the navigation tabs in your mobile admin layout."
              );
            }}
          >
            <Text style={styles.menuIcon}>☰</Text>
          </Pressable>

          <View style={styles.logoBox}>
            <Text style={styles.logoText}>KVM</Text>
          </View>

          <View style={styles.brandContainer}>
            <Text style={styles.brandTitle}>KVM Admin</Text>
            <Text style={styles.brandSubtitle}>
              Home Lift Portal
            </Text>
          </View>
        </View>
      </View>

      {/* PAGE TITLE */}
      <View style={styles.pageHeader}>
        <View>
          <Text style={styles.pageEyebrow}>
            Customer Management
          </Text>

          <Text style={styles.pageTitle}>Enquiries</Text>
        </View>

        <Pressable
          style={styles.refreshButton}
          onPress={loadEnquiries}
        >
          <Text style={styles.refreshIcon}>↻</Text>
        </Pressable>
      </View>

      {/* MAIN SCROLL */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        keyboardShouldPersistTaps="handled"
      >
        {/* SEARCH */}
        <View style={styles.filterCard}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search customer, phone, email..."
              placeholderTextColor="#98A2B3"
              style={styles.searchInput}
              returnKeyType="search"
            />
          </View>

          <Pressable
            style={styles.filterSelect}
            onPress={() =>
              setShowStatusPicker(
                showStatusPicker ? false : true
              )
            }
          >
            <Text style={styles.filterText}>
              {statusFilter}
            </Text>

            <Text style={styles.filterArrow}>
              {showStatusPicker ? "⌃" : "⌄"}
            </Text>
          </Pressable>

          {showStatusPicker && (
            <View style={styles.filterDropdown}>
              {STATUS_OPTIONS.map((status) => (
                <Pressable
                  key={status}
                  style={styles.filterOption}
                  onPress={() => {
                    setStatusFilter(status);
                    setShowStatusPicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      status === statusFilter &&
                        styles.filterOptionActive,
                    ]}
                  >
                    {status}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* LOADING */}
        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator
              size="large"
              color="#FF9F00"
            />
            <Text style={styles.loadingText}>
              Loading enquiries...
            </Text>
          </View>
        ) : filteredEnquiries.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>□</Text>
            <Text style={styles.emptyTitle}>
              No enquiries found
            </Text>
            <Text style={styles.emptyText}>
              Try changing your search or status filter.
            </Text>
          </View>
        ) : (
          filteredEnquiries.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <View
                key={String(item.id)}
                style={[
                  styles.enquiryCard,
                  isExpanded && styles.enquiryCardExpanded,
                ]}
              >
                {/* COLLAPSED HEADER */}
                <Pressable
                  style={styles.enquiryHeader}
                  onPress={() =>
                    setExpandedId(
                      isExpanded ? null : item.id
                    )
                  }
                >
                  <View style={styles.avatar}>
                    <Text style={styles.avatarIcon}>♙</Text>
                  </View>

                  <View style={styles.customerInfo}>
                    <View style={styles.nameRow}>
                      <Text
                        style={styles.customerName}
                        numberOfLines={1}
                      >
                        {getName(item)}
                      </Text>

                      <View style={styles.newBadge}>
                        <Text style={styles.newBadgeText}>
                          {getStatus(item)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.subInfoRow}>
                      <Text
                        style={styles.phoneText}
                        numberOfLines={1}
                      >
                        {getPhone(item)}
                      </Text>

                      <Text
                        style={styles.requirementText}
                        numberOfLines={1}
                      >
                        {getRequirement(item)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.expandButton}>
                    <Text style={styles.expandIcon}>
                      {isExpanded ? "⌃" : "⌄"}
                    </Text>
                  </View>
                </Pressable>

                {/* EXPANDED */}
                {isExpanded &&
                  renderExpandedContent(item)}
              </View>
            );
          })
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FC",
  },

  header: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  headerTop: {
    height: 86,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  menuButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  menuIcon: {
    fontSize: 29,
    color: "#475569",
  },

  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D9DEE8",
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#071022",
  },

  brandContainer: {
    marginLeft: 12,
    flex: 1,
  },

  brandTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#080D21",
  },

  brandSubtitle: {
    fontSize: 14,
    color: "#8B97AA",
    marginTop: 2,
  },

  pageHeader: {
    backgroundColor: "#FFFFFF",
    minHeight: 184,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 32,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E1E5EC",
  },

  pageEyebrow: {
    fontSize: 18,
    fontWeight: "600",
    color: "#718096",
    marginBottom: 10,
  },

  pageTitle: {
    fontSize: 42,
    lineHeight: 48,
    fontWeight: "800",
    color: "#05091B",
  },

  refreshButton: {
    width: 70,
    height: 70,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E6ED",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 3,
  },

  refreshIcon: {
    fontSize: 34,
    color: "#334155",
  },

  scroll: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 30,
    paddingTop: 38,
  },

  filterCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 20,
    marginBottom: 28,

    borderWidth: 1,
    borderColor: "#E0E5ED",

    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 3,

    position: "relative",
    zIndex: 20,
  },

  searchBox: {
    height: 76,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#DCE2EA",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  searchIcon: {
    fontSize: 32,
    color: "#8EA0B8",
    marginRight: 12,
  },

  searchInput: {
    flex: 1,
    fontSize: 20,
    color: "#101828",
    paddingVertical: 0,
  },

  filterSelect: {
    height: 76,
    marginTop: 18,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#DCE2EA",
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
  },

  filterText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },

  filterArrow: {
    fontSize: 23,
    color: "#344054",
  },

  filterDropdown: {
    position: "absolute",
    left: 20,
    right: 20,
    top: 116,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#DCE2EA",

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    elevation: 8,
  },

  filterOption: {
    paddingHorizontal: 20,
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1F5",
  },

  filterOptionText: {
    fontSize: 18,
    color: "#344054",
  },

  filterOptionActive: {
    color: "#F59E0B",
    fontWeight: "700",
  },

  loadingBox: {
    minHeight: 250,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginTop: 14,
    fontSize: 16,
    color: "#718096",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 40,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E1E6ED",
  },

  emptyIcon: {
    fontSize: 45,
    color: "#A5B4C7",
  },

  emptyTitle: {
    marginTop: 15,
    fontSize: 22,
    fontWeight: "800",
    color: "#0A1024",
  },

  emptyText: {
    marginTop: 7,
    fontSize: 16,
    color: "#7A879A",
    textAlign: "center",
  },

  enquiryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#DEE4EC",

    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 3,

    overflow: "hidden",
  },

  enquiryCardExpanded: {
    borderColor: "#D8E0EA",
  },

  enquiryHeader: {
    minHeight: 148,
    paddingHorizontal: 30,
    paddingVertical: 22,
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 86,
    height: 86,
    borderRadius: 22,
    backgroundColor: "#030719",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  avatarIcon: {
    color: "#FFFFFF",
    fontSize: 40,
  },

  customerInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: 24,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: 0,
  },

  customerName: {
    flexShrink: 1,
    fontSize: 23,
    fontWeight: "800",
    color: "#05091B",
  },

  newBadge: {
    backgroundColor: "#DCEBFF",
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginLeft: 12,
    flexShrink: 0,
  },

  newBadgeText: {
    color: "#2563C7",
    fontSize: 16,
    fontWeight: "700",
  },

  subInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
    gap: 18,
  },

  phoneText: {
    color: "#718096",
    fontSize: 16,
    flexShrink: 1,
  },

  requirementText: {
    color: "#718096",
    fontSize: 16,
    flexShrink: 1,
  },

  expandButton: {
    width: 50,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  expandIcon: {
    fontSize: 34,
    color: "#8EA0B8",
  },

  expandedArea: {
    backgroundColor: "#F7F9FC",
    borderTopWidth: 1,
    borderTopColor: "#E0E5ED",
    padding: 30,
  },

  detailsGrid: {
    width: "100%",
  },

  detailCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 23,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E1E6ED",

    shadowColor: "#0F172A",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 2,
  },

  detailCardFull: {
    width: "100%",
  },

  detailLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  detailIcon: {
    width: 28,
    fontSize: 22,
    color: "#8EA3BD",
  },

  detailLabel: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
    color: "#8EA0B8",
  },

  detailValue: {
    fontSize: 21,
    lineHeight: 30,
    fontWeight: "700",
    color: "#071022",
  },

  statusSelect: {
    height: 58,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#DCE2EA",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
  },

  statusSelectText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#101828",
  },

  chevronSmall: {
    fontSize: 22,
    color: "#344054",
  },

  statusDropdown: {
    marginTop: 7,
    borderWidth: 1,
    borderColor: "#DCE2EA",
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },

  statusOption: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1F5",
  },

  statusOptionText: {
    fontSize: 17,
    color: "#344054",
  },

  statusOptionActive: {
    color: "#F59E0B",
    fontWeight: "800",
  },

  statusLoader: {
    marginTop: 8,
    alignSelf: "flex-start",
  },

  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 6,
  },

  actionButton: {
    minHeight: 62,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DCE2EA",
    backgroundColor: "#FFFFFF",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    paddingHorizontal: 20,

    minWidth: 140,
    flexGrow: 1,
    flexBasis: "45%",
  },

  callButton: {
    backgroundColor: "#030719",
    borderColor: "#030719",
  },

  callIcon: {
    color: "#FFFFFF",
    fontSize: 25,
    marginRight: 10,
  },

  callButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },

  actionIcon: {
    color: "#344054",
    fontSize: 24,
    marginRight: 10,
  },

  actionText: {
    color: "#344054",
    fontSize: 18,
    fontWeight: "700",
  },

  deleteButton: {
    backgroundColor: "#FFF5F5",
    borderColor: "#F8CACA",
  },

  deleteIcon: {
    color: "#DC2626",
    fontSize: 23,
    marginRight: 10,
  },

  deleteText: {
    color: "#DC2626",
    fontSize: 18,
    fontWeight: "800",
  },
});