import { useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Divider,
  Drawer,
  Empty,
  Form,
  Input,
  Modal,
  Progress,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Timeline,
  Tooltip,
  Typography,
  message,
} from "antd";
import {
  AlertOutlined,
  ArrowUpOutlined,
  BellOutlined,
  EnvironmentOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
  SettingOutlined,
  ToolOutlined,
  TeamOutlined,
  CarOutlined,
  SendOutlined,
} from "@ant-design/icons";
import "./App.css";

const { Title, Text } = Typography;

const initialFlights = [
  {
    key: "1",
    flight: "DL 482",
    airline: "Delta Air Lines",
    origin: "Los Angeles",
    destination: "New York",
    time: "18:35",
    gate: "A04",
    aircraft: "A321",
    status: "Boarding",
    type: "Arrival",
  },
  {
    key: "2",
    flight: "UA 216",
    airline: "United Airlines",
    origin: "Chicago",
    destination: "New York",
    time: "18:42",
    gate: "A06",
    aircraft: "B737",
    status: "On time",
    type: "Arrival",
  },
  {
    key: "3",
    flight: "AA 109",
    airline: "American Airlines",
    origin: "New York",
    destination: "Miami",
    time: "18:50",
    gate: "B02",
    aircraft: "A320",
    status: "Delayed",
    type: "Departure",
  },
  {
    key: "4",
    flight: "B6 721",
    airline: "JetBlue",
    origin: "New York",
    destination: "Boston",
    time: "19:05",
    gate: "B05",
    aircraft: "A220",
    status: "On time",
    type: "Departure",
  },
  {
    key: "5",
    flight: "DL 817",
    airline: "Delta Air Lines",
    origin: "Atlanta",
    destination: "New York",
    time: "19:15",
    gate: "A02",
    aircraft: "B737",
    status: "On time",
    type: "Arrival",
  },
];

const initialGates = [
  {
    id: "A01",
    flight: "DL 305",
    airline: "Delta",
    status: "Occupied",
    progress: 72,
  },
  {
    id: "A02",
    flight: "DL 817",
    airline: "Delta",
    status: "Occupied",
    progress: 20,
  },
  {
    id: "A03",
    flight: "—",
    airline: "Available",
    status: "Available",
    progress: 0,
  },
  {
    id: "A04",
    flight: "DL 482",
    airline: "Delta",
    status: "Occupied",
    progress: 85,
  },
  {
    id: "A05",
    flight: "—",
    airline: "Maintenance",
    status: "Maintenance",
    progress: 0,
  },
  {
    id: "A06",
    flight: "UA 216",
    airline: "United",
    status: "Occupied",
    progress: 38,
  },
  {
    id: "B01",
    flight: "—",
    airline: "Available",
    status: "Available",
    progress: 0,
  },
  {
    id: "B02",
    flight: "AA 109",
    airline: "American",
    status: "Occupied",
    progress: 55,
  },
  {
    id: "B03",
    flight: "—",
    airline: "Available",
    status: "Available",
    progress: 0,
  },
  {
    id: "B04",
    flight: "—",
    airline: "Available",
    status: "Available",
    progress: 0,
  },
  {
    id: "B05",
    flight: "B6 721",
    airline: "JetBlue",
    status: "Occupied",
    progress: 15,
  },
  {
    id: "B06",
    flight: "—",
    airline: "Available",
    status: "Available",
    progress: 0,
  },
];

const initialTurnarounds = [
  {
    id: "DL 482",
    gate: "A04",
    aircraft: "Airbus A321",
    destination: "New York",
    progress: 85,
    stage: "Boarding",
    team: "Crew Alpha",
    remaining: "12 min",
    tasks: ["Unloading", "Cleaning", "Catering", "Fueling", "Boarding"],
    completed: 4,
  },
  {
    id: "UA 216",
    gate: "A06",
    aircraft: "Boeing 737",
    destination: "New York",
    progress: 38,
    stage: "Ground services",
    team: "Crew Bravo",
    remaining: "34 min",
    tasks: ["Unloading", "Cleaning", "Catering", "Fueling", "Boarding"],
    completed: 2,
  },
  {
    id: "AA 109",
    gate: "B02",
    aircraft: "Airbus A320",
    destination: "Miami",
    progress: 55,
    stage: "Catering",
    team: "Crew Charlie",
    remaining: "26 min",
    tasks: ["Unloading", "Cleaning", "Catering", "Fueling", "Boarding"],
    completed: 3,
  },
];

const initialIncidents = [
  {
    id: 1,
    severity: "High",
    title: "Fuel truck unavailable",
    detail: "Vehicle FT-04 reported mechanical failure.",
    location: "Gate A06",
    time: "18:12",
    resolved: false,
  },
  {
    id: 2,
    severity: "Medium",
    title: "Departure delay",
    detail: "AA 109 delayed due to late inbound aircraft.",
    location: "Gate B02",
    time: "18:08",
    resolved: false,
  },
  {
    id: 3,
    severity: "Low",
    title: "Gate inspection completed",
    detail: "Routine inspection completed successfully.",
    location: "Gate B04",
    time: "17:55",
    resolved: true,
  },
];

const initialResources = [
  { name: "Ground crew", available: 18, total: 24, icon: <TeamOutlined /> },
  { name: "Baggage tractors", available: 7, total: 9, icon: <CarOutlined /> },
  { name: "Fuel trucks", available: 3, total: 4, icon: <ToolOutlined /> },
  { name: "Catering trucks", available: 5, total: 6, icon: <ToolOutlined /> },
];

function statusColor(status) {
  const colors = {
    "On time": "success",
    Boarding: "processing",
    Delayed: "error",
    Occupied: "blue",
    Available: "success",
    Maintenance: "warning",
    High: "error",
    Medium: "warning",
    Low: "default",
  };
  return colors[status] || "default";
}

function App() {
  const [flights, setFlights] = useState(initialFlights);
  const [gates, setGates] = useState(initialGates);
  const [turnarounds, setTurnarounds] = useState(initialTurnarounds);
  const [incidents, setIncidents] = useState(initialIncidents);
  const [flightSearch, setFlightSearch] = useState("");
  const [flightType, setFlightType] = useState("All flights");
  const [activeView, setActiveView] = useState("Overview");
  const [showFlightModal, setShowFlightModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const filteredFlights = useMemo(() => {
    return flights.filter((flight) => {
      const matchesSearch =
        flight.flight.toLowerCase().includes(flightSearch.toLowerCase()) ||
        flight.origin.toLowerCase().includes(flightSearch.toLowerCase()) ||
        flight.destination.toLowerCase().includes(flightSearch.toLowerCase());

      const matchesType =
        flightType === "All flights" || flight.type === flightType;

      return matchesSearch && matchesType;
    });
  }, [flights, flightSearch, flightType]);

  const activeIncidents = incidents.filter((incident) => !incident.resolved);
  const occupiedGates = gates.filter(
    (gate) => gate.status === "Occupied",
  ).length;
  const availableGates = gates.filter(
    (gate) => gate.status === "Available",
  ).length;

  const flightColumns = [
    {
      title: "FLIGHT",
      dataIndex: "flight",
      key: "flight",
      render: (value, record) => (
        <Space orientation="vertical" size={0}>
          <Text strong>{value}</Text>
          <Text type="secondary" className="table-subtext">
            {record.airline}
          </Text>
        </Space>
      ),
    },
    {
      title: "ROUTE",
      key: "route",
      render: (_, record) => (
        <Space size={8}>
          <Text>{record.origin}</Text>
          <ArrowUpOutlined className="route-arrow" />
          <Text>{record.destination}</Text>
        </Space>
      ),
    },
    {
      title: "TIME",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "GATE",
      dataIndex: "gate",
      key: "gate",
      render: (value) => <Tag color="blue">{value}</Tag>,
    },
    {
      title: "AIRCRAFT",
      dataIndex: "aircraft",
      key: "aircraft",
    },
    {
      title: "STATUS",
      dataIndex: "status",
      key: "status",
      render: (value) => <Tag color={statusColor(value)}>{value}</Tag>,
    },
  ];

  function addFlight(values) {
    const newFlight = {
      key: String(Date.now()),
      flight: values.flight.toUpperCase(),
      airline: values.airline,
      origin: values.origin,
      destination: values.destination,
      time: values.time,
      gate: values.gate || "Unassigned",
      aircraft: values.aircraft,
      status: "On time",
      type: values.type,
    };

    setFlights((current) => [...current, newFlight]);
    setShowFlightModal(false);
    form.resetFields();
    messageApi.success("Flight added to the operations schedule.");
  }

  function toggleGate(gateId) {
    setGates((current) =>
      current.map((gate) => {
        if (gate.id !== gateId) return gate;

        const nextStatus =
          gate.status === "Available" ? "Maintenance" : "Available";

        return {
          ...gate,
          status: nextStatus,
          flight: "—",
          airline: nextStatus,
          progress: 0,
        };
      }),
    );
    messageApi.success(`Gate ${gateId} status updated.`);
  }

  function advanceTurnaround(id) {
    setTurnarounds((current) =>
      current.map((item) => {
        if (item.id !== id) return item;

        const nextCompleted = Math.min(item.completed + 1, item.tasks.length);
        const nextProgress = Math.round(
          (nextCompleted / item.tasks.length) * 100,
        );

        return {
          ...item,
          completed: nextCompleted,
          progress: nextProgress,
          stage:
            nextCompleted === item.tasks.length
              ? "Completed"
              : item.tasks[nextCompleted],
        };
      }),
    );
    messageApi.success(`${id} turnaround stage advanced.`);
  }

  function toggleIncident(id) {
    setIncidents((current) =>
      current.map((incident) =>
        incident.id === id
          ? { ...incident, resolved: !incident.resolved }
          : incident,
      ),
    );
  }

  function renderGate(gate) {
    const isAvailable = gate.status === "Available";
    const isMaintenance = gate.status === "Maintenance";

    return (
      <div
        className={`gate-tile ${
          isAvailable ? "gate-available" : ""
        } ${isMaintenance ? "gate-maintenance" : ""}`}
        key={gate.id}
      >
        <div className="gate-topline">
          <Text strong>{gate.id}</Text>
          {isAvailable ? (
            <Badge status="success" />
          ) : isMaintenance ? (
            <Badge status="warning" />
          ) : (
            <Badge status="processing" />
          )}
        </div>

        <div className="gate-plane">
          {isAvailable ? (
            <EnvironmentOutlined />
          ) : isMaintenance ? (
            <ToolOutlined />
          ) : (
            <SendOutlined />
          )}
        </div>

        <Text className="gate-flight" strong>
          {gate.flight}
        </Text>
        <Text type="secondary" className="gate-airline">
          {gate.airline}
        </Text>

        {gate.status === "Occupied" ? (
          <Progress
            percent={gate.progress}
            showInfo={false}
            size="small"
            strokeColor="#39b8a5"
          />
        ) : (
          <div className="gate-status-label">{gate.status.toUpperCase()}</div>
        )}

        {gate.status !== "Occupied" && (
          <Button type="link" size="small" onClick={() => toggleGate(gate.id)}>
            {isAvailable ? "Set maintenance" : "Mark available"}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="app-shell">
      {contextHolder}

      <header className="top-header">
        <div className="brand">
          <div className="brand-symbol">
            <SendOutlined />
          </div>
          <div>
            <div className="brand-name">
              AIR<span>OPS</span>
            </div>
            <div className="brand-subtitle">GROUND OPERATIONS CONTROL</div>
          </div>
        </div>

        <div className="airport-selector">
          <EnvironmentOutlined />
          <div>
            <Text strong>METRO INTERNATIONAL</Text>
            <Text type="secondary">JFK · NEW YORK</Text>
          </div>
        </div>

        <nav className="top-navigation">
          {["Overview", "Flights", "Turnarounds", "Resources"].map((view) => (
            <button
              key={view}
              className={activeView === view ? "nav-active" : ""}
              onClick={() => setActiveView(view)}
            >
              {view}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <Tooltip title="Refresh sample data">
            <Button
              type="text"
              icon={<ReloadOutlined />}
              onClick={() => messageApi.info("Operations data refreshed.")}
            />
          </Tooltip>
          <Badge count={activeIncidents.length} size="small">
            <Button
              type="text"
              icon={<BellOutlined />}
              onClick={() => setShowNotifications(true)}
            />
          </Badge>
          <Avatar className="operator-avatar">OP</Avatar>
        </div>
      </header>

      <main className="main-content">
        <section className="page-heading">
          <div>
            <div className="eyebrow">
              <span className="live-dot" />
              LIVE OPERATIONS
              <span className="heading-divider">/</span>
              THURSDAY, DECEMBER 24
            </div>
            <Title level={2}>Airport Operations Center</Title>
            <Text type="secondary">
              Monitor aircraft movements, coordinate ground services, and manage
              turnaround activity.
            </Text>
          </div>

          <Space>
            <Button
              icon={<PlusOutlined />}
              type="primary"
              onClick={() => setShowFlightModal(true)}
            >
              Add flight
            </Button>
            <Button icon={<SettingOutlined />}>Settings</Button>
          </Space>
        </section>

        <section className="operations-strip">
          <div className="strip-item">
            <span className="strip-label">AIRCRAFT ON GROUND</span>
            <span className="strip-value">08</span>
            <span className="strip-note">Across 12 gates</span>
          </div>
          <div className="strip-item">
            <span className="strip-label">ACTIVE TURNAROUNDS</span>
            <span className="strip-value">
              {turnarounds.length.toString().padStart(2, "0")}
            </span>
            <span className="strip-note">Being serviced</span>
          </div>
          <div className="strip-item">
            <span className="strip-label">GATE AVAILABILITY</span>
            <span className="strip-value">
              {availableGates.toString().padStart(2, "0")}
              <span className="strip-total"> / {gates.length}</span>
            </span>
            <span className="strip-note">Available for assignment</span>
          </div>
          <div className="strip-item">
            <span className="strip-label">ACTIVE INCIDENTS</span>
            <span
              className={`strip-value ${activeIncidents.length ? "warning-number" : ""}`}
            >
              {activeIncidents.length.toString().padStart(2, "0")}
            </span>
            <span className="strip-note">Require attention</span>
          </div>
          <div className="strip-item strip-status">
            <Badge status="success" />
            <div>
              <Text strong>Systems operational</Text>
              <Text type="secondary">Last sync: just now</Text>
            </div>
          </div>
        </section>

        {activeView === "Overview" && (
          <>
            <section className="overview-grid">
              <div className="map-panel">
                <div className="panel-heading">
                  <div>
                    <div className="section-kicker">TERMINAL A + B</div>
                    <Title level={4}>Gate & Apron Overview</Title>
                    <Text type="secondary">
                      Select a gate to manage its availability.
                    </Text>
                  </div>
                  <Space size={12} className="map-legend">
                    <span>
                      <i className="legend-dot occupied" /> Occupied
                    </span>
                    <span>
                      <i className="legend-dot available" /> Available
                    </span>
                    <span>
                      <i className="legend-dot maintenance" /> Maintenance
                    </span>
                  </Space>
                </div>

                <div className="terminal-map">
                  <div className="terminal-label">
                    <span>TERMINAL A</span>
                    <span>CONCOURSE NORTH</span>
                  </div>
                  <div className="gate-grid">
                    {gates.slice(0, 6).map(renderGate)}
                  </div>

                  <div className="apron-divider">
                    <span>APRON / TAXIWAY ACCESS</span>
                    <div className="taxiway-line" />
                    <span className="apron-direction">
                      ← AIRCRAFT MOVEMENT →
                    </span>
                  </div>

                  <div className="terminal-label">
                    <span>TERMINAL B</span>
                    <span>CONCOURSE SOUTH</span>
                  </div>
                  <div className="gate-grid">
                    {gates.slice(6, 12).map(renderGate)}
                  </div>
                </div>

                <div className="map-footer">
                  <Text type="secondary">
                    <EnvironmentOutlined /> Illustrative terminal layout · Gate
                    status is interactive
                  </Text>
                  <Text type="secondary">
                    {occupiedGates} occupied / {gates.length} total gates
                  </Text>
                </div>
              </div>

              <div className="right-column">
                <Card className="incident-panel" variant="borderless">
                  <div className="panel-heading compact">
                    <div>
                      <div className="section-kicker">ATTENTION REQUIRED</div>
                      <Title level={4}>Operational Alerts</Title>
                    </div>
                    <Badge count={activeIncidents.length} />
                  </div>

                  {activeIncidents.length === 0 ? (
                    <Empty description="No active incidents" />
                  ) : (
                    activeIncidents.map((incident) => (
                      <div className="incident-item" key={incident.id}>
                        <div className="incident-icon">
                          <AlertOutlined />
                        </div>
                        <div className="incident-content">
                          <div className="incident-title-row">
                            <Text strong>{incident.title}</Text>
                            <Tag color={statusColor(incident.severity)}>
                              {incident.severity}
                            </Tag>
                          </div>
                          <Text type="secondary">{incident.detail}</Text>
                          <div className="incident-meta">
                            <span>{incident.location}</span>
                            <span>{incident.time}</span>
                          </div>
                          <Button
                            type="link"
                            size="small"
                            onClick={() => toggleIncident(incident.id)}
                          >
                            Resolve incident
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </Card>

                <Card className="resource-panel" variant="borderless">
                  <div className="panel-heading compact">
                    <div>
                      <div className="section-kicker">GROUND SUPPORT</div>
                      <Title level={4}>Resource Availability</Title>
                    </div>
                    <Button type="text" size="small">
                      View all
                    </Button>
                  </div>

                  {initialResources.map((resource) => (
                    <div className="resource-row" key={resource.name}>
                      <div className="resource-icon">{resource.icon}</div>
                      <div className="resource-details">
                        <Text strong>{resource.name}</Text>
                        <Progress
                          percent={Math.round(
                            (resource.available / resource.total) * 100,
                          )}
                          showInfo={false}
                          size="small"
                          strokeColor="#36b6a3"
                        />
                      </div>
                      <Text strong className="resource-count">
                        {resource.available}/{resource.total}
                      </Text>
                    </div>
                  ))}
                </Card>
              </div>
            </section>

            <section className="lower-grid">
              <Card className="flight-panel" variant="borderless">
                <div className="panel-heading">
                  <div>
                    <div className="section-kicker">SCHEDULED MOVEMENTS</div>
                    <Title level={4}>Flight Operations Board</Title>
                  </div>
                  <Space wrap>
                    <Input
                      allowClear
                      prefix={<SearchOutlined />}
                      placeholder="Search flight or city"
                      value={flightSearch}
                      onChange={(event) => setFlightSearch(event.target.value)}
                      className="flight-search"
                    />
                    <Select
                      value={flightType}
                      onChange={setFlightType}
                      options={[
                        { value: "All flights", label: "All flights" },
                        { value: "Arrival", label: "Arrivals" },
                        { value: "Departure", label: "Departures" },
                      ]}
                      style={{ width: 130 }}
                    />
                  </Space>
                </div>

                <Table
                  columns={flightColumns}
                  dataSource={filteredFlights}
                  pagination={false}
                  size="middle"
                  scroll={{ x: 650 }}
                  locale={{ emptyText: "No matching flights" }}
                />
              </Card>

              <Card className="turnaround-panel" variant="borderless">
                <div className="panel-heading">
                  <div>
                    <div className="section-kicker">AIRCRAFT SERVICING</div>
                    <Title level={4}>Active Turnarounds</Title>
                  </div>
                  <Tag color="processing">{turnarounds.length} ACTIVE</Tag>
                </div>

                {turnarounds.map((item) => (
                  <div className="turnaround-item" key={item.id}>
                    <div className="turnaround-top">
                      <div>
                        <Text strong>{item.id}</Text>
                        <Text type="secondary"> · Gate {item.gate}</Text>
                      </div>
                      <Text type="secondary">{item.remaining}</Text>
                    </div>
                    <div className="turnaround-stage">{item.stage}</div>
                    <Progress
                      percent={item.progress}
                      strokeColor="#36b6a3"
                      railColor="#e9eef3"
                    />
                    <div className="turnaround-bottom">
                      <Text type="secondary">{item.team}</Text>
                      <Button
                        type="link"
                        size="small"
                        disabled={item.completed >= item.tasks.length}
                        onClick={() => advanceTurnaround(item.id)}
                      >
                        Advance stage
                      </Button>
                    </div>
                  </div>
                ))}
              </Card>
            </section>
          </>
        )}

        {activeView === "Flights" && (
          <Card className="full-panel" variant="borderless">
            <div className="panel-heading">
              <div>
                <div className="section-kicker">SCHEDULED MOVEMENTS</div>
                <Title level={4}>Flight Schedule</Title>
              </div>
              <Space>
                <Input
                  allowClear
                  prefix={<SearchOutlined />}
                  placeholder="Search flight or city"
                  value={flightSearch}
                  onChange={(event) => setFlightSearch(event.target.value)}
                  style={{ width: 220 }}
                />
                <Select
                  value={flightType}
                  onChange={setFlightType}
                  options={[
                    { value: "All flights", label: "All flights" },
                    { value: "Arrival", label: "Arrivals" },
                    { value: "Departure", label: "Departures" },
                  ]}
                  style={{ width: 140 }}
                />
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => setShowFlightModal(true)}
                >
                  Add flight
                </Button>
              </Space>
            </div>
            <Table
              columns={flightColumns}
              dataSource={filteredFlights}
              pagination={{ pageSize: 8 }}
              scroll={{ x: 650 }}
            />
          </Card>
        )}

        {activeView === "Turnarounds" && (
          <Card className="full-panel" variant="borderless">
            <div className="panel-heading">
              <div>
                <div className="section-kicker">AIRCRAFT SERVICING</div>
                <Title level={4}>Turnaround Coordination</Title>
              </div>
              <Tag color="processing">{turnarounds.length} ACTIVE</Tag>
            </div>
            <Row gutter={[16, 16]}>
              {turnarounds.map((item) => (
                <Col xs={24} lg={8} key={item.id}>
                  <Card className="turnaround-detail-card">
                    <Space align="center">
                      <Avatar icon={<SendOutlined />} />
                      <div>
                        <Text strong>{item.id}</Text>
                        <div>
                          <Text type="secondary">
                            {item.aircraft} · Gate {item.gate}
                          </Text>
                        </div>
                      </div>
                    </Space>
                    <Divider />
                    <Statistic
                      title="Turnaround progress"
                      value={item.progress}
                      suffix="%"
                    />
                    <Progress percent={item.progress} strokeColor="#36b6a3" />
                    <Text type="secondary">Current stage: {item.stage}</Text>
                    <Timeline
                      className="task-timeline"
                      items={item.tasks.map((task, index) => ({
                        color: index < item.completed ? "green" : "gray",
                        children: task,
                      }))}
                    />
                    <Button
                      type="primary"
                      block
                      disabled={item.completed >= item.tasks.length}
                      onClick={() => advanceTurnaround(item.id)}
                    >
                      Advance to next stage
                    </Button>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        )}

        {activeView === "Resources" && (
          <Card className="full-panel" variant="borderless">
            <div className="section-kicker">GROUND SUPPORT</div>
            <Title level={4}>Resource Availability</Title>
            <Text type="secondary">
              Current sample availability of personnel and ground support
              equipment.
            </Text>
            <Row gutter={[16, 16]} className="resource-cards">
              {initialResources.map((resource) => (
                <Col xs={24} sm={12} lg={6} key={resource.name}>
                  <Card>
                    <Statistic
                      title={resource.name}
                      value={resource.available}
                      suffix={`/ ${resource.total}`}
                      prefix={resource.icon}
                    />
                    <Progress
                      percent={Math.round(
                        (resource.available / resource.total) * 100,
                      )}
                      strokeColor="#36b6a3"
                    />
                    <Text type="secondary">
                      {resource.total - resource.available} currently assigned
                      or unavailable
                    </Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        )}

        <footer className="app-footer">
          <span>
            AIR<span className="footer-accent">OPS</span> · GROUND OPERATIONS
            MANAGEMENT
          </span>
          <span>DEMO ENVIRONMENT · SAMPLE DATA</span>
        </footer>
      </main>

      <Modal
        title="Add Flight to Schedule"
        open={showFlightModal}
        onCancel={() => setShowFlightModal(false)}
        onOk={() => form.submit()}
        okText="Add flight"
        destroyOnHidden
      >
        <Form form={form} layout="vertical" onFinish={addFlight}>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="flight"
                label="Flight number"
                rules={[{ required: true }]}
              >
                <Input placeholder="e.g. DL 510" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="airline"
                label="Airline"
                rules={[{ required: true }]}
              >
                <Input placeholder="Airline name" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="origin"
                label="Origin"
                rules={[{ required: true }]}
              >
                <Input placeholder="Origin city" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="destination"
                label="Destination"
                rules={[{ required: true }]}
              >
                <Input placeholder="Destination city" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item name="time" label="Time" rules={[{ required: true }]}>
                <Input placeholder="19:30" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="gate" label="Gate">
                <Select
                  placeholder="Select"
                  options={gates.map((gate) => ({
                    value: gate.id,
                    label: gate.id,
                    disabled: gate.status !== "Available",
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="aircraft"
                label="Aircraft"
                rules={[{ required: true }]}
              >
                <Input placeholder="A320" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="type"
            label="Movement type"
            rules={[{ required: true }]}
          >
            <Select
              placeholder="Select type"
              options={[
                { value: "Arrival", label: "Arrival" },
                { value: "Departure", label: "Departure" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Drawer
        title="Operational Notifications"
        open={showNotifications}
        onClose={() => setShowNotifications(false)}
        size={360}
      >
        {activeIncidents.length === 0 ? (
          <Empty description="No active notifications" />
        ) : (
          activeIncidents.map((incident) => (
            <Alert
              key={incident.id}
              className="drawer-alert"
              type={incident.severity === "High" ? "error" : "warning"}
              showIcon
              message={incident.title}
              description={`${incident.detail} · ${incident.location}`}
            />
          ))
        )}
      </Drawer>
    </div>
  );
}

export default App;
