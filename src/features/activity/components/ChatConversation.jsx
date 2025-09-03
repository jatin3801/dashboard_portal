import React, { useEffect, useState } from "react";
import "../styles/ChatConversation.css";
import { Skeleton, Switch, Typography } from "@mui/material";
import parse from "html-react-parser";
import { removeOuterPTags } from "../../../utils/helper";
import ReactMarkdown from "react-markdown";
import { useGetSummary } from "../api";
import { useUserStore } from "../../../store/use-user-store";

const ChatConversation = ({ sessions, isLoading = false }) => {
  const [selectedSessionIndex, setSelectedSessionIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const { selectedBot } = useUserStore();
  const payload = {
    botId: selectedBot?.bot_id,
    sessionId: !!sessions?.length && sessions[selectedSessionIndex]?.session_id,
    showSummary,
  };
  const { data: summaryData, isLoading: summaryLoadding } =
    useGetSummary(payload);

  const handleShowSummary = (event) => {
    setShowSummary(event.target.checked);
  };

  useEffect(() => {
    setShowSummary(false);
  }, [selectedSessionIndex]);

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          padding: "8px 0px",
        }}
      >
        <Switch onChange={handleShowSummary} checked={showSummary} />
        <Typography variant="h6">Summary</Typography>
      </div>
      <div className="chat-logs-container">
        <div className="sessions-list">
          {isLoading ? (
            <div>
              {[1, 2, 3, 4, 5]?.map((i) => (
                <div style={{ padding: "5px 10px" }}>
                  <Skeleton variant="rounded" width={"100%"} height={55} />
                </div>
              ))}
            </div>
          ) : (
            <>
              {" "}
              {sessions.map((session, index) => (
                <div
                  key={index}
                  className={`session-item ${
                    index === selectedSessionIndex ? "selected" : ""
                  }`}
                  onClick={() => setSelectedSessionIndex(index)}
                >
                  <Typography variant="body2" noWrap>
                    <span style={{ fontWeight: "600" }}>Client : </span>{" "}
                    {session?.queryResultPairs?.slice(-1)[0]?.query}
                  </Typography>
                  <Typography
                    style={{ display: "flex", gap: "3px" }}
                    variant="body2"
                    noWrap
                  >
                    <span style={{ fontWeight: "600" }}>Bot : </span>{" "}
                    {parse(
                      removeOuterPTags(
                        session?.queryResultPairs?.slice(-1)[0]?.result
                      )
                    )}
                  </Typography>
                </div>
              ))}
            </>
          )}
        </div>
        <div className="conversation">
          {isLoading ? (
            <div>
              {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5]?.map((i, index) => (
                <div
                  style={{
                    padding: "10px",
                    display: "flex",
                    justifyContent: index % 2 === 0 ? "flex-end" : "",
                  }}
                >
                  <Skeleton variant="rounded" width={"80%"} height={28} />
                </div>
              ))}
            </div>
          ) : (
            <>
              {sessions.length > 0 ? (
                showSummary ? (
                  summaryLoadding ? (
                    <div>
                      {[1, 2, 3]?.map((i) => (
                        <div style={{ padding: "5px 10px" }}>
                          <Skeleton
                            variant="rounded"
                            width={"100%"}
                            height={30}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <div className="summary-heading-cont">
                        <div className="summary-heading-line-1" />
                        <Typography
                          variant="h4"
                          style={{ padding: "8px 14px 0px 14px" }}
                        >
                          Summary
                        </Typography>
                        <div className="summary-heading-line-2" />
                      </div>
                      <Typography variant="h6">
                        <ReactMarkdown>{summaryData}</ReactMarkdown>
                      </Typography>
                    </>
                  )
                ) : (
                  <div>
                    {sessions[selectedSessionIndex]?.queryResultPairs?.map(
                      (pair, index) => (
                        <div key={index} className="conversation-item">
                          <div className="user-query">{pair.query}</div>
                          <div className="bot-response">
                            <ReactMarkdown>
                              {parse(removeOuterPTags(pair.result))}
                            </ReactMarkdown>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )
              ) : (
                <p>Select a session to view the conversation</p>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default ChatConversation;
